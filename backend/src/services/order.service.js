const prisma = require("../config/prisma");
const { AppError } = require("../utils/AppError");
const mailService = require("../emails/mailService");
const auditLog = require("../utils/auditLog");
const path = require("path");
const fs = require("fs");

const orderService = {
  // ─── USER: Create Order ───────────────────────────────────
  createOrder: async ({ userId, description, note, files }, req) => {
    if (!files || files.length === 0) {
      throw new AppError("En az bir görsel yüklemelisiniz.", 400);
    }

    const order = await prisma.order.create({
      data: {
        userId,
        description,
        note,
        images: {
          create: files.map((f) => ({
            url: `/uploads/${f.filename}`,
            filename: f.filename,
            size: f.size,
          })),
        },
      },
      include: { images: true, user: true },
    });

    await auditLog({
      userId,
      action: "CREATE",
      entity: "Order",
      entityId: order.id,
      newValues: { description, imageCount: files.length },
      req,
    });

    // Non-blocking mail
    mailService.sendOrderCreated(order.user, order).catch(console.error);

    return order;
  },

  // ─── USER: Get Own Orders ─────────────────────────────────
  getMyOrders: async (userId) => {
    return prisma.order.findMany({
      where: { userId, deletedAt: null },
      include: { images: true },
      orderBy: { createdAt: "desc" },
    });
  },

  // ─── USER: Get Single Own Order ───────────────────────────
  getMyOrder: async (userId, orderId) => {
    const order = await prisma.order.findFirst({
      where: { id: orderId, userId, deletedAt: null },
      include: { images: true },
    });
    if (!order) throw new AppError("Sipariş bulunamadı.", 404);
    return order;
  },

  // ─── SELLER: Get All Orders ───────────────────────────────
  getAllOrders: async (filters = {}) => {
    const { orderStatus, page = 1, limit = 20 } = filters;
    const skip = (page - 1) * limit;

    const where = { deletedAt: null };
    if (orderStatus) where.orderStatus = orderStatus;

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: { images: true, user: { select: { id: true, firstName: true, lastName: true, email: true } } },
        orderBy: { createdAt: "desc" },
        skip,
        take: parseInt(limit),
      }),
      prisma.order.count({ where }),
    ]);

    return { orders, total, page: parseInt(page), limit: parseInt(limit) };
  },

  // ─── SELLER: Update Order Status ─────────────────────────
  updateOrderStatus: async (orderId, { orderStatus, rejectionReason }, req) => {
    const order = await prisma.order.findFirst({
      where: { id: orderId, deletedAt: null },
      include: { user: true },
    });

    if (!order) throw new AppError("Sipariş bulunamadı.", 404);

    const oldStatus = order.orderStatus;

    const updated = await prisma.order.update({
      where: { id: orderId },
      data: {
        orderStatus,
        ...(rejectionReason && { rejectionReason }),
      },
      include: { user: true, images: true },
    });

    await auditLog({
      userId: req.user.id,
      action: "UPDATE",
      entity: "Order",
      entityId: orderId,
      oldValues: { orderStatus: oldStatus },
      newValues: { orderStatus },
      req,
    });

    // Send appropriate email
    if (orderStatus === "APPROVED") mailService.sendOrderApproved(order.user, updated).catch(console.error);
    if (orderStatus === "REJECTED") mailService.sendOrderRejected(order.user, updated).catch(console.error);
    if (orderStatus === "COMPLETED") mailService.sendOrderCompleted(order.user, updated).catch(console.error);

    return updated;
  },

  // ─── SELLER: Update Delivery Status ──────────────────────
  updateDeliveryStatus: async (orderId, { deliveryStatus }, req) => {
    const order = await prisma.order.findFirst({
      where: { id: orderId, deletedAt: null },
      include: { user: true },
    });

    if (!order) throw new AppError("Sipariş bulunamadı.", 404);
    if (order.orderStatus !== "APPROVED") {
      throw new AppError("Sadece onaylanan siparişlerin teslimat durumu değiştirilebilir.", 400);
    }

    const updated = await prisma.order.update({
      where: { id: orderId },
      data: { deliveryStatus },
      include: { user: true, images: true },
    });

    await auditLog({
      userId: req.user.id,
      action: "UPDATE",
      entity: "Order",
      entityId: orderId,
      oldValues: { deliveryStatus: order.deliveryStatus },
      newValues: { deliveryStatus },
      req,
    });

    mailService.sendDeliveryStatusChanged(order.user, updated).catch(console.error);

    return updated;
  },

  // ─── DESIGNER: Get Assigned Orders ───────────────────────
  getDesignerOrders: async (filters = {}) => {
    const { designerStatus } = filters;

    const where = {
      orderStatus: "APPROVED",
      deletedAt: null,
    };
    if (designerStatus) where.designerStatus = designerStatus;

    return prisma.order.findMany({
      where,
      include: {
        images: true,
        user: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  },

  // ─── DESIGNER: Update Designer Status ────────────────────
  updateDesignerStatus: async (orderId, { designerStatus }, req) => {
    const order = await prisma.order.findFirst({
      where: { id: orderId, orderStatus: "APPROVED", deletedAt: null },
    });

    if (!order) throw new AppError("Sipariş bulunamadı veya yetkiniz yok.", 404);

    const updated = await prisma.order.update({
      where: { id: orderId },
      data: { designerStatus },
      include: { user: true, images: true },
    });

    await auditLog({
      userId: req.user.id,
      action: "UPDATE",
      entity: "Order",
      entityId: orderId,
      oldValues: { designerStatus: order.designerStatus },
      newValues: { designerStatus },
      req,
    });

    return updated;
  },

  // ─── SELLER: Dashboard Stats ──────────────────────────────
  getStats: async () => {
    const [total, newOrders, approved, rejected, completed, inProgress] = await Promise.all([
      prisma.order.count({ where: { deletedAt: null } }),
      prisma.order.count({ where: { orderStatus: "NEW", deletedAt: null } }),
      prisma.order.count({ where: { orderStatus: "APPROVED", deletedAt: null } }),
      prisma.order.count({ where: { orderStatus: "REJECTED", deletedAt: null } }),
      prisma.order.count({ where: { orderStatus: "COMPLETED", deletedAt: null } }),
      prisma.order.count({ where: { designerStatus: "IN_PROGRESS", deletedAt: null } }),
    ]);

    return { total, new: newOrders, approved, rejected, completed, inProgress };
  },

  // ─── Soft Delete ──────────────────────────────────────────
  softDeleteOrder: async (orderId, userId, req) => {
    const order = await prisma.order.findFirst({
      where: { id: orderId, deletedAt: null },
    });
    if (!order) throw new AppError("Sipariş bulunamadı.", 404);

    await prisma.order.update({
      where: { id: orderId },
      data: { deletedAt: new Date() },
    });

    await auditLog({
      userId,
      action: "DELETE",
      entity: "Order",
      entityId: orderId,
      req,
    });
  },
};

module.exports = orderService;
