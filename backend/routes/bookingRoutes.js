// backend/routes/bookingRoutes.js
import express from "express";
import {
  createBookingController,
  updateBookingController,
  getUserBookings,
  deleteBookingController,
  getAllBookingsController,
  getBookingsCount,
  getBookingsStats,
  addPrescriptionController,
  addUserDocumentsController,
} from "../controllers/bookingController.js";

import { multiUpload } from "../middlewares/upload.js";

const router = express.Router();

// Create booking (uploads: booking_receipt, booking_prescription[], booking_user_doc[])
router.post("/create", multiUpload, createBookingController);

// Update booking (same fields allowed)
router.put("/update/:bookingId", multiUpload, updateBookingController);

// Get user bookings
router.get("/user/:userId", getUserBookings);

// Get all bookings (admin)
router.get("/all", getAllBookingsController);

// Delete booking
router.delete("/delete/:bookingId", deleteBookingController);

// Dashboard stats
router.get("/count/all", getBookingsCount);
router.get("/stats", getBookingsStats);

// Add prescription / user docs (JSON arrays in body)
router.post("/add-prescription", addPrescriptionController);
router.post("/add-documents", addUserDocumentsController);

export default router;
