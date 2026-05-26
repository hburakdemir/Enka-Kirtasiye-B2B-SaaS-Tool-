const prisma = require("../config/prisma");
const { AppError } = require("../utils/AppError");
const fs = require("fs");
const path = require("path");

const galleryService = {
  getAll: async () =>
    prisma.galleryImage.findMany({
      where: { isActive: true, deletedAt: null },
      orderBy: { createdAt: "desc" },
    }),

  create: async ({ file, title }) => {
    if (!file) throw new AppError("Görsel zorunludur.", 400);

    return prisma.galleryImage.create({
      data: {
        url: `/uploads/${file.filename}`,
        filename: file.filename,
        size: file.size,
        title: title || null,
      },
    });
  },

  delete: async (id) => {
    const image = await prisma.galleryImage.findFirst({
      where: { id, deletedAt: null },
    });

    if (!image) throw new AppError("Görsel bulunamadı.", 404);

    // Soft delete
    await prisma.galleryImage.update({
      where: { id },
      data: { deletedAt: new Date(), isActive: false },
    });

    // Optionally delete physical file
    try {
      const filePath = path.join(process.env.UPLOAD_DIR || "uploads", image.filename);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    } catch (_) {}
  },
};

module.exports = galleryService;
