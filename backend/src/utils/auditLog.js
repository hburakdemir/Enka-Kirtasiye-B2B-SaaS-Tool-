const prisma = require("../config/prisma");

const auditLog = async ({
  userId = null,
  action,
  entity,
  entityId = null,
  oldValues = null,
  newValues = null,
  req = null,
}) => {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        entity,
        entityId,
        oldValues,
        newValues,
        ipAddress: req?.ip || req?.headers?.["x-forwarded-for"] || null,
        userAgent: req?.headers?.["user-agent"] || null,
      },
    });
  } catch (err) {
    console.error("AuditLog error:", err.message);
  }
};

module.exports = auditLog;
