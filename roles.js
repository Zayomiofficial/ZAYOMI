const ZAYOMI_ROLES = {
  OWNER: {
    level: 1,
    parent: null,
    permissions: ["ALL"]
  },
  SUPER_ADMIN: {
    level: 2,
    parent: "OWNER",
    permissions: ["MANAGE_BD", "MANAGE_AGENTS"]
  },
  BD_ADMIN: {
    level: 3,
    parent: "SUPER_ADMIN",
    permissions: ["MANAGE_AGENTS"]
  },
  AGENT: {
    level: 4,
    parent: "BD_ADMIN",
    permissions: ["MANAGE_OWN_HOSTS"]
  },
  HOST: {
    level: 5,
    parent: "AGENT",
    permissions: ["HOST_ROOMS"]
  },
  RESELLER: {
    level: 3,
    parent: "OWNER",
    permissions: [
      "VIEW_OWN_COINS",
      "VIEW_CUSTOMER_RECORDS",
      "VIEW_TRANSFER_HISTORY",
      "REQUEST_REFUND"
    ]
  }
};

function hasPermission(role, permission) {
  const r = ZAYOMI_ROLES[role];
  if (!r) return false;
  return r.permissions.includes("ALL") || r.permissions.includes(permission);
}

function canApproveRefund(role) {
  return role === "OWNER";
}

function canApproveExtraCoins(role) {
  return role === "OWNER";
}
const USER_ROLES = {
  "100001": "OWNER"
};

function getUserRole(userId) {
  return USER_ROLES[String(userId)] || "HOST";
}
