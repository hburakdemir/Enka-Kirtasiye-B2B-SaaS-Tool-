const orderService = require("../services/order.service");
const { catchAsync } = require("../utils/AppError");

const orderController = {
  // USER
  createOrder: catchAsync(async (req, res) => {
    const order = await orderService.createOrder(
      { userId: req.user.id, ...req.body, files: req.files },
      req
    );
    res.status(201).json({ success: true, message: "Sipariş oluşturuldu.", data: { order } });
  }),

  getMyOrders: catchAsync(async (req, res) => {
    const orders = await orderService.getMyOrders(req.user.id);
    res.json({ success: true, data: { orders } });
  }),

  getMyOrder: catchAsync(async (req, res) => {
    const order = await orderService.getMyOrder(req.user.id, req.params.id);
    res.json({ success: true, data: { order } });
  }),

  // SELLER
  getAllOrders: catchAsync(async (req, res) => {
    const result = await orderService.getAllOrders(req.query);
    res.json({ success: true, data: result });
  }),

  updateOrderStatus: catchAsync(async (req, res) => {
    const order = await orderService.updateOrderStatus(req.params.id, req.body, req);
    res.json({ success: true, message: "Sipariş durumu güncellendi.", data: { order } });
  }),

  updateDeliveryStatus: catchAsync(async (req, res) => {
    const order = await orderService.updateDeliveryStatus(req.params.id, req.body, req);
    res.json({ success: true, message: "Teslimat durumu güncellendi.", data: { order } });
  }),

  getStats: catchAsync(async (req, res) => {
    const stats = await orderService.getStats();
    res.json({ success: true, data: { stats } });
  }),

  // DESIGNER
  getDesignerOrders: catchAsync(async (req, res) => {
    const orders = await orderService.getDesignerOrders(req.query);
    res.json({ success: true, data: { orders } });
  }),

  updateDesignerStatus: catchAsync(async (req, res) => {
    const order = await orderService.updateDesignerStatus(req.params.id, req.body, req);
    res.json({ success: true, message: "Tasarım durumu güncellendi.", data: { order } });
  }),

  softDeleteOrder: catchAsync(async (req, res) => {
    await orderService.softDeleteOrder(req.params.id, req.user.id, req);
    res.json({ success: true, message: "Sipariş silindi." });
  }),
};

module.exports = orderController;
