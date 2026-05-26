const { z } = require("zod");

// ─── Auth Validators ──────────────────────────────────────────
const registerSchema = z.object({
  firstName: z
    .string({ required_error: "İsim zorunludur." })
    .min(2, "İsim en az 2 karakter olmalıdır.")
    .max(50, "İsim en fazla 50 karakter olabilir.")
    .trim(),
  lastName: z
    .string({ required_error: "Soyisim zorunludur." })
    .min(2, "Soyisim en az 2 karakter olmalıdır.")
    .max(50, "Soyisim en fazla 50 karakter olabilir.")
    .trim(),
  email: z
    .string({ required_error: "Email zorunludur." })
    .email("Geçerli bir email adresi giriniz.")
    .toLowerCase()
    .trim(),
  password: z
    .string({ required_error: "Şifre zorunludur." })
    .min(8, "Şifre en az 8 karakter olmalıdır.")
    .regex(/[A-Z]/, "Şifre en az bir büyük harf içermelidir.")
    .regex(/[0-9]/, "Şifre en az bir rakam içermelidir."),
});

const loginSchema = z.object({
  email: z
    .string({ required_error: "Email zorunludur." })
    .email("Geçerli bir email adresi giriniz.")
    .toLowerCase()
    .trim(),
  password: z.string({ required_error: "Şifre zorunludur." }).min(1, "Şifre zorunludur."),
});

const forgotPasswordSchema = z.object({
  email: z
    .string({ required_error: "Email zorunludur." })
    .email("Geçerli bir email adresi giriniz.")
    .toLowerCase()
    .trim(),
});

const resetPasswordSchema = z.object({
  token: z.string({ required_error: "Token zorunludur." }),
  password: z
    .string({ required_error: "Şifre zorunludur." })
    .min(8, "Şifre en az 8 karakter olmalıdır.")
    .regex(/[A-Z]/, "Şifre en az bir büyük harf içermelidir.")
    .regex(/[0-9]/, "Şifre en az bir rakam içermelidir."),
});

// ─── Order Validators ─────────────────────────────────────────
const createOrderSchema = z.object({
  description: z
    .string({ required_error: "Sipariş açıklaması zorunludur." })
    .min(10, "Açıklama en az 10 karakter olmalıdır.")
    .max(1000, "Açıklama en fazla 1000 karakter olabilir.")
    .trim(),
  note: z.string().max(500).trim().optional(),
});

const updateOrderStatusSchema = z.object({
  orderStatus: z.enum(["APPROVED", "REJECTED", "COMPLETED"], {
    errorMap: () => ({ message: "Geçersiz sipariş durumu." }),
  }),
  rejectionReason: z.string().max(500).trim().optional(),
});

const updateDesignerStatusSchema = z.object({
  designerStatus: z.enum(["IN_PROGRESS", "COMPLETED"], {
    errorMap: () => ({ message: "Geçersiz tasarımcı durumu." }),
  }),
});

const updateDeliveryStatusSchema = z.object({
  deliveryStatus: z.enum(["WAITING", "SENT_TO_ARTIST", "ON_THE_WAY", "DELIVERED"], {
    errorMap: () => ({ message: "Geçersiz teslimat durumu." }),
  }),
});

// ─── Gallery Validators ───────────────────────────────────────
const galleryImageSchema = z.object({
  title: z.string().max(100).trim().optional(),
});

// ─── Middleware Factory ───────────────────────────────────────
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const errors = result.error.errors.map((e) => ({
      field: e.path.join("."),
      message: e.message,
    }));
    return res.status(400).json({
      success: false,
      status: "fail",
      message: "Doğrulama hatası.",
      errors,
    });
  }
  req.body = result.data;
  next();
};

module.exports = {
  validate,
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  createOrderSchema,
  updateOrderStatusSchema,
  updateDesignerStatusSchema,
  updateDeliveryStatusSchema,
  galleryImageSchema,
};
