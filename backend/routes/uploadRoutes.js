// backend/routes/uploadRoutes.js
import express from "express";
import upload from "../middlewares/upload.js";

const router = express.Router();

// POST /api/upload
router.post("/", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  // File is stored under /uploads (static served from server.js)
  const fileUrl = `/uploads/${req.file.filename}`;

  res.json({
    message: "File uploaded successfully",
    file: req.file.filename,
    fileUrl: fileUrl,
  });
});

export default router;
