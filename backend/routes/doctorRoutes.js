// backend/routes/doctorRoutes.js
import express from "express";
import upload from "../middlewares/upload.js";

import {
  getDoctors,
  getDoctor,
  createDoctor,
  updateDoctor,
  deleteDoctor,
  getDoctorCount,
  loginDoctor,        // 🔹 import login
} from "../controllers/doctorController.js";

const router = express.Router();

// 🔹 Doctor login (must be before any conflicting POST patterns – safe here)
router.post("/login", loginDoctor);

// Get all doctors
router.get("/", getDoctors);

// Get doctor by ID
router.get("/:id", getDoctor);

// Create doctor with image upload (stored in uploads/Doctor)
router.post("/", upload.single("doctor_image"), createDoctor);

// Update doctor with image upload
router.put("/:id", upload.single("doctor_image"), updateDoctor);

// Delete doctor
router.delete("/:id", deleteDoctor);

// Doctor count
router.get("/count/all", getDoctorCount);

export default router;
