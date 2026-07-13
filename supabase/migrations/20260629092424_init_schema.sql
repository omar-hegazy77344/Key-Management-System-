-- KMS initial domain schema.
--
-- Stores facts, not presentation: a key row has no holder name, duration, or
-- avatar colour. Who holds a key right now is derived from the latest
-- checkout/return in `events`; display strings are formatted in the app.
--
-- Multi-tenancy: every property-scoped table carries `vms_property_id`. RLS
-- policies (added in a later migration) filter every query by it; until then
-- isolation is not enforced. `vms_property_id` is `text` until the VMS id
-- format is confirmed.


-- Shared trigger: keep `updated_at` current on every UPDATE. The `properties`
-- mirror uses `last_synced_at` instead and doesn't use this.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;


-- Enums — fixed value sets, enforced by the database.

create type public.key_status as enum (
  'available',     -- in the cabinet, can be checked out
  'checked_out',   -- currently held by a key_user
  'overdue',       -- held past its expected return
  'lost',          -- reported/declared lost
  'deactivated'    -- retired; no longer in service
);

create type public.key_tier as enum (
  'master',        -- highest access (e.g. floor master)
  'restricted',    -- sensitive areas, extra controls
  'standard'       -- ordinary individual key
);

create type public.key_user_status as enum (
  'active',
  'suspended',     -- temporarily barred from taking keys
  'archived'       -- left the org; kept for history
);

create type public.card_status as enum (
  'active',
  'revoked',       -- intentionally disabled
  'lost'           -- physically lost; must not grant access
);

create type public.authorisation_type as enum (
  'role',          -- allowed because of their job role
  'department',    -- allowed because of their department
  'individual',    -- allowed as a specific named person
  'temporary'      -- time-boxed grant (use valid_from / valid_until)
);

create type public.event_type as enum (
  'checkout',
  'return',
  'access_denied',
  'recall',
  'escalation',
  'grant_access',
  'policy_alert',
  'system'         -- station online/offline, shift start, etc.
);

create type public.gate_decision as enum (
  'granted',
  'denied'
);


-- properties: thin local mirror of VMS properties. VMS is the source of truth;
-- this holds id + name so foreign keys resolve and the dashboard can show a
-- property name without calling VMS on every page load. A sync job upserts rows
-- and stamps last_synced_at.
create table public.properties (
  vms_property_id text primary key,          -- text until the VMS id format is confirmed
  name            text not null,
  last_synced_at  timestamptz not null default now()
);
-- TODO: RLS — an admin may only SELECT properties they have VMS access to.


-- keys: the physical keys / fobs being tracked. Durable facts only; the current
-- holder and duration are derived from events, not stored here.
create table public.keys (
  id              uuid primary key default gen_random_uuid(),
  vms_property_id text not null references public.properties (vms_property_id),

  key_code        text not null,             -- human code, e.g. "K-0900"
  label           text not null,             -- display name, e.g. "Floor 9 Master Key"
  location        text,                      -- e.g. "Tower A · Level 9" (optional)

  nfc_fob_id      text,                       -- the physical fob's id; null until enrolled

  tier            public.key_tier   not null default 'standard',
  status          public.key_status not null default 'available',

  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),

  -- key_code is unique within a property (two properties may both have "K-001").
  constraint keys_property_code_unique unique (vms_property_id, key_code)
);

-- A fob maps to at most one key, enforced only on rows where a fob is assigned,
-- so many keys can sit with a null fob without colliding.
create unique index keys_nfc_fob_id_unique
  on public.keys (nfc_fob_id)
  where nfc_fob_id is not null;

-- Common dashboard queries: list by property, filter by status.
create index keys_property_idx        on public.keys (vms_property_id);
create index keys_property_status_idx on public.keys (vms_property_id, status);

create trigger keys_set_updated_at
  before update on public.keys
  for each row execute function public.set_updated_at();
-- TODO: RLS — rows visible/writable only for the caller's property.


-- key_users: KMS-native key holders (staff/contractors), not VMS admins. They
-- never log in; their NFC card is their identity (see key_user_cards). Live
-- counters are derived from events, not stored.
create table public.key_users (
  id              uuid primary key default gen_random_uuid(),
  vms_property_id text not null references public.properties (vms_property_id),

  name            text not null,
  department      text,
  role            text,
  status          public.key_user_status not null default 'active',

  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index key_users_property_idx        on public.key_users (vms_property_id);
create index key_users_property_status_idx on public.key_users (vms_property_id, status);

create trigger key_users_set_updated_at
  before update on public.key_users
  for each row execute function public.set_updated_at();
-- TODO: RLS — scoped to the caller's property.


-- key_user_cards: NFC card credentials. Modelled as their own table (not a
-- column on key_users) because enrolment, revocation, and lost cards are real
-- lifecycle events, and a user can have several cards over time. nfc_card_id is
-- what a gate reader presents as the person's identity.
--
-- vms_property_id is duplicated here (derivable via key_user_id) so RLS can
-- filter directly without a join, and as a guard rail.
create table public.key_user_cards (
  id              uuid primary key default gen_random_uuid(),
  vms_property_id text not null references public.properties (vms_property_id),
  key_user_id     uuid not null references public.key_users (id) on delete cascade,

  nfc_card_id     text not null,             -- the card's credential id
  status          public.card_status not null default 'active',

  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- A card id identifies exactly one enrolment.
create unique index key_user_cards_nfc_card_id_unique
  on public.key_user_cards (nfc_card_id);

create index key_user_cards_user_idx     on public.key_user_cards (key_user_id);
create index key_user_cards_property_idx on public.key_user_cards (vms_property_id);

create trigger key_user_cards_set_updated_at
  before update on public.key_user_cards
  for each row execute function public.set_updated_at();
-- TODO: RLS — scoped to the caller's property.


-- authorisations: who may take which key. The gate-decision API consults this.
-- `type` records why the person is allowed (role/department/individual/
-- temporary); valid_from/valid_until bound temporary grants (null = no bound).
create table public.authorisations (
  id              uuid primary key default gen_random_uuid(),
  vms_property_id text not null references public.properties (vms_property_id),
  key_user_id     uuid not null references public.key_users (id) on delete cascade,
  key_id          uuid not null references public.keys (id)      on delete cascade,

  type            public.authorisation_type not null,
  valid_from      timestamptz,               -- null = no start bound
  valid_until     timestamptz,               -- null = no end bound

  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index authorisations_property_idx on public.authorisations (vms_property_id);
create index authorisations_user_idx     on public.authorisations (key_user_id);
create index authorisations_key_idx      on public.authorisations (key_id);

create trigger authorisations_set_updated_at
  before update on public.authorisations
  for each row execute function public.set_updated_at();
-- TODO: RLS — scoped to the caller's property.


-- events: immutable, append-only audit log. Every checkout, return, denial,
-- recall, and escalation is one row, never updated or deleted. The bigint
-- identity key gives a natural append-only ordering.
--
-- key_id / key_user_id are nullable because some events have neither (e.g. a
-- 'system' "all stations online" event). On delete they set null, so removing a
-- key never erases history.
--
-- Append-only is enforced at the RLS layer (added later): allow INSERT + SELECT,
-- deny UPDATE and DELETE.
create table public.events (
  id              bigint generated always as identity primary key,
  vms_property_id text not null references public.properties (vms_property_id),

  event_type      public.event_type not null,
  key_id          uuid references public.keys (id)      on delete set null,
  key_user_id     uuid references public.key_users (id) on delete set null,

  method          text,                       -- e.g. 'nfc', 'nfc_pin', 'badge', 'manual', 'auto'
  gate_ref        text,                       -- which reader/gate/station, e.g. "Station 2 — Tower A"
  decision        public.gate_decision,       -- set only for access events (granted/denied)
  reason_code     text,                       -- machine-readable reason, e.g. 'not_authorised', 'card_lost'

  created_at      timestamptz not null default now()
  -- no updated_at: audit rows do not change.
);

-- Most reads are "latest events for this property".
create index events_property_created_idx on public.events (vms_property_id, created_at desc);
create index events_key_idx              on public.events (key_id);
create index events_key_user_idx         on public.events (key_user_id);
-- TODO: RLS — append-only: allow INSERT + SELECT for the caller's property;
-- deny UPDATE and DELETE for everyone.
