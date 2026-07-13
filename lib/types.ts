export type KeyStatus = "available" | "checked-out" | "overdue" | "lost" | "deactivated";
export type KeyType = "master" | "sub-master" | "individual" | "restricted" | "emergency";
export type KeyLevel = "master" | "restricted" | "standard";
export type KeyCategory = "master" | "restricted" | "fb" | "plant";
export type AlertSeverity = "critical" | "high" | "medium" | "info" | "resolved";

export interface KeyDoc {
  keyId: string;
  name: string;
  location: string;
  type: KeyType;
  level: KeyLevel;
  status: KeyStatus;
  holder?: string;
  holderInit?: string;
  holderColor?: string;
  duration?: string;
  deadline?: string;
  departments: string[];
  category: KeyCategory;
  nfc: string;
  station?: string;
  property: string;
  permit?: boolean;
  critical?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserDoc {
  name: string;
  initials: string;
  role: string;
  department: string;
  color: string;
  keysAuthorized?: number;
  holdingNow?: number;
  overdueCount?: number;
  lastActivity?: string;
  property: string;
}

export interface LogDoc {
  eventId: string;
  timestamp: string;
  event: string;
  user: string;
  key: string;
  method: string;
  reader: string;
  property: string;
}

export interface AlertDoc {
  alertId: string;
  type: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  status: "active" | "acknowledged" | "resolved" | "dismissed";
  holder?: string;
  keyId?: string;
  keyName?: string;
  escalationTimeline?: { label: string; status: "done" | "current" | "pending" }[];
  property: string;
  createdAt: string;
}

export interface PropertyDoc {
  slug: string;
  name: string;
  location: string;
  stations: number;
  departments: number;
}

export interface StatsResponse {
  keysOut: number;
  available: number;
  overdue: number;
  total: number;
  avgCheckout: string;
  lostKeys: number;
  stations: number;
  departments: number;
}
