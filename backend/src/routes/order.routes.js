const express = require("express");
const router = express.Router();

const orderController = require("../controllers/order.controller");
const { protect } = require("../middlewares/auth.middleware");
const { restrictTo } = require("../middlewares/rbac.middleware");
const { uploadOrderImages } = require("../middlewares/upload.middleware");
const {
  validate,
  createOrderSchema,
  updateOrderStatusSchema,
  updateDesignerStatusSchema,
  updateDeliveryStatusSchema,
} = require("../validators/schemas");

router.use(protect);

// ─── USER ──────────────────────────────────────────────────
router.post(
  "/",
  restrictTo("USER"),
  uploadOrderImages,
  validate(createOrderSchema),
  orderController.createOrder
);
router.get("/my", restrictTo("USER"), orderController.getMyOrders);
router.get("/my/:id", restrictTo("USER"), orderController.getMyOrder);

// ─── SELLER ────────────────────────────────────────────────
router.get(
  "/all",
  restrictTo("SELLER"),
  orderController.getAllOrders
);
router.get(
  "/stats",
  restrictTo("SELLER"),
  orderController.getStats
);
router.patch(
  "/:id/status",
  restrictTo("SELLER"),
  validate(updateOrderStatusSchema),
  orderController.updateOrderStatus
);
router.patch(
  "/:id/delivery-status",
  restrictTo("SELLER"),
  validate(updateDeliveryStatusSchema),
  orderController.updateDeliveryStatus
);
router.delete(
  "/:id",
  restrictTo("SELLER"),
  orderController.softDeleteOrder
);

// ─── DESIGNER ──────────────────────────────────────────────
router.get(
  "/designer",
  restrictTo("DESIGNER"),
  orderController.getDesignerOrders
);
router.patch(
  "/:id/designer-status",
  restrictTo("DESIGNER"),
  validate(updateDesignerStatusSchema),
  orderController.updateDesignerStatus
);

module.exports = router;
