import PageHeader from "@/components/PageHeader";
import { fetchUsers } from "@/lib/api-client";

export const dynamic = "force-dynamic";
const PROPERTY = "atlantis-the-palm";

export default async function UsersPage() {
  const users = await fetchUsers(PROPERTY);

  return (
    <div>
      <PageHeader
        title="Users & Permissions"
        subtitle={`Key access authorisations for ${users.length} enrolled users at Atlantis The Palm.`}
        actions={
          <>
            <button className="btn btn-secondary">+ Grant Temporary Access</button>
            <button className="btn btn-ghost">Manage Roles</button>
          </>
        }
      />

      <div className="bg-white border border-line rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-bg-subtle">
            <tr>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">User</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Department</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Role</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Keys Authorised</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Holding Now</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Overdue</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Last Activity</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u.name}
                className="border-t border-line hover:bg-bg-subtle/40"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-semibold flex-shrink-0"
                      style={{ background: u.color }}
                    >
                      {u.initials}
                    </div>
                    <div className="font-semibold text-navy text-[13px]">
                      {u.name}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-[13px] text-navy-soft">
                  {u.department}
                </td>
                <td className="px-4 py-3 text-[13px] text-navy-soft">{u.role}</td>
                <td className="px-4 py-3 text-[13px] text-navy">
                  {u.keysAuthorized}
                </td>
                <td className="px-4 py-3 text-[13px] text-navy">{u.holdingNow}</td>
                <td className="px-4 py-3">
                  {u.overdueCount && u.overdueCount > 0 ? (
                    <span className="pill pill-danger">{u.overdueCount}</span>
                  ) : (
                    <span className="text-navy-mute text-[13px]">0</span>
                  )}
                </td>
                <td className="px-4 py-3 text-[13px] font-mono text-navy-soft">
                  {u.lastActivity}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
