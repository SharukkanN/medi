// backend/controllers/bookingController.js
import pool from "../config/db.js";

// ✅ Create booking
export const createBookingController = async (req, res) => {
  try {
    const {
      user_id,
      user_email,
      user_mobile,
      doctor_firstname,
      doctor_lastname,
      doctor_specialty,
      booking_date,
      booking_time,
      booking_fees,
      booking_status,
    } = req.body;

    // File handling
    let booking_receipt = req.files?.booking_receipt
      ? req.files.booking_receipt[0].filename
      : null;
    let booking_prescription = req.files?.booking_prescription
      ? req.files.booking_prescription.map((f) => f.filename).join(",")
      : null;
    let booking_user_doc = req.files?.booking_user_doc
      ? req.files.booking_user_doc.map((f) => f.filename).join(",")
      : null;

    const [result] = await pool.query(
      `INSERT INTO bookings
        (user_id, user_email, user_mobile, doctor_firstname, doctor_lastname, doctor_specialty,
         booking_date, booking_time, booking_fees, booking_receipt,
         booking_prescription, booking_user_doc, booking_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        user_email,
        user_mobile,
        doctor_firstname,
        doctor_lastname,
        doctor_specialty,
        booking_date,
        booking_time,
        booking_fees,
        booking_receipt,
        booking_prescription,
        booking_user_doc,
        booking_status || "Pending",
      ]
    );

    res
      .status(201)
      .json({ message: "Booking created successfully", booking_id: result.insertId });
  } catch (err) {
    console.error("Error creating booking:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get bookings by user
export const getUserBookings = async (req, res) => {
  try {
    const user_id = req.params.userId;
    const [rows] = await pool.query(
      "SELECT * FROM bookings WHERE user_id=? ORDER BY booking_id DESC",
      [user_id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get all bookings (Admin)
export const getAllBookingsController = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM bookings ORDER BY booking_id DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Update booking
export const updateBookingController = async (req, res) => {
  try {
    const booking_id = req.params.bookingId;
    const updateData = { ...req.body };

    if (req.files?.booking_receipt)
      updateData.booking_receipt = req.files.booking_receipt[0].filename;
    if (req.files?.booking_prescription)
      updateData.booking_prescription = req.files.booking_prescription
        .map((f) => f.filename)
        .join(",");
    if (req.files?.booking_user_doc)
      updateData.booking_user_doc = req.files.booking_user_doc
        .map((f) => f.filename)
        .join(",");

    const [result] = await pool.query(
      "UPDATE bookings SET ? WHERE booking_id=?",
      [updateData, booking_id]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Booking not found" });

    res.json({ message: "Booking updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Delete booking
export const deleteBookingController = async (req, res) => {
  try {
    const booking_id = req.params.bookingId;
    const [result] = await pool.query(
      "DELETE FROM bookings WHERE booking_id=?",
      [booking_id]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Booking stats
export const getBookingsCount = async (req, res) => {
  try {
    const [[{ count }]] = await pool.query(
      "SELECT COUNT(*) AS count FROM bookings"
    );
    res.json({ count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getBookingsStats = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT booking_status, COUNT(*) AS total FROM bookings GROUP BY booking_status"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Add prescription (JSON array in body)
export const addPrescriptionController = async (req, res) => {
  try {
    const { BookingId, Prescription } = req.body;
    if (!BookingId || !Array.isArray(Prescription))
      return res.status(400).json({ message: "Invalid input" });

    const [result] = await pool.query(
      "UPDATE bookings SET booking_prescription=? WHERE booking_id=?",
      [JSON.stringify(Prescription), BookingId]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Booking not found" });

    res.json({ message: "Prescription added successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Add user documents (JSON array in body)
export const addUserDocumentsController = async (req, res) => {
  try {
    const { BookingId, Documents } = req.body;
    if (!BookingId || !Array.isArray(Documents))
      return res.status(400).json({ message: "Invalid input" });

    const [result] = await pool.query(
      "UPDATE bookings SET booking_user_doc=? WHERE booking_id=?",
      [JSON.stringify(Documents), BookingId]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Booking not found" });

    res.json({ message: "Documents added successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
