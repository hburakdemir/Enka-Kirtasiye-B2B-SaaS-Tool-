const galleryService = require("../services/gallery.service");
const { catchAsync } = require("../utils/AppError");

const galleryController = {
  getAll: catchAsync(async (req, res) => {
    const images = await galleryService.getAll();
    res.json({ success: true, data: { images } });
  }),

  create: catchAsync(async (req, res) => {
    const image = await galleryService.create({ file: req.file, title: req.body.title });
    res.status(201).json({ success: true, message: "Görsel eklendi.", data: { image } });
  }),

  delete: catchAsync(async (req, res) => {
    await galleryService.delete(req.params.id);
    res.json({ success: true, message: "Görsel silindi." });
  }),
};

module.exports = galleryController;
