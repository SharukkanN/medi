// backend/controllers/doctorController.js
import * as Doctor from "../models/doctorModel.js";

// Base URL for doctor images
const IMAGE_URL = "/uploads/Doctor/";

// 🔹 NEW: Doctor login
export const loginDoctor = async (req, res) => {
  try {
    const { doctor_username, doctor_password } = req.body;

    if (!doctor_username || !doctor_password) {
      return res
        .status(400)
        .json({ message: "Username and password are required" });
    }

    const doctor = await Doctor.getDoctorByUsername(doctor_username);

    if (!doctor) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // ⚠️ Plain-text password check (you can switch to bcrypt later)
    if (doctor.doctor_password !== doctor_password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Simple dummy token so frontend has something to store
    const token = "doctor_dummy_token";

    // Attach full image URL like in getDoctors()
    const doctorWithImage = {
      ...doctor,
      doctor_image: doctor.doctor_image
        ? `${req.protocol}://${req.get("host")}${IMAGE_URL}${doctor.doctor_image}`
        : null,
    };

    return res.json({ doctor: doctorWithImage, token });
  } catch (err) {
    console.error("Doctor login error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Get all doctors
export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.getAllDoctors();

    const updatedDoctors = doctors.map((d) => ({
      ...d,
      doctor_image: d.doctor_image
        ? `${req.protocol}://${req.get("host")}${IMAGE_URL}${d.doctor_image}`
        : null,
    }));

    res.json(updatedDoctors);
  } catch (err) {
    console.error("Error fetching doctors:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get doctor by ID
export const getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.getDoctorById(req.params.id);

    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    doctor.doctor_image = doctor.doctor_image
      ? `${req.protocol}://${req.get("host")}${IMAGE_URL}${doctor.doctor_image}`
      : null;

    res.json(doctor);
  } catch (err) {
    console.error("Error fetching doctor:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Create doctor
export const createDoctor = async (req, res) => {
  try {
    const doctorData = req.body;

    // If file uploaded, attach filename
    if (req.file) {
      doctorData.doctor_image = req.file.filename;
    }

    const doctor = await Doctor.createDoctor(doctorData);

    res.status(201).json(doctor);
  } catch (err) {
    console.error("Error creating doctor:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update doctor
export const updateDoctor = async (req, res) => {
  try {
    const doctorData = req.body;

    if (req.file) {
      doctorData.doctor_image = req.file.filename;
    }

    const rows = await Doctor.updateDoctor(req.params.id, doctorData);
    if (rows === 0)
      return res.status(404).json({ message: "Doctor not found" });

    res.json({ message: "Doctor updated" });
  } catch (err) {
    console.error("Error updating doctor:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete doctor
export const deleteDoctor = async (req, res) => {
  try {
    const rows = await Doctor.deleteDoctor(req.params.id);
    if (rows === 0)
      return res.status(404).json({ message: "Doctor not found" });

    res.json({ message: "Doctor deleted" });
  } catch (err) {
    console.error("Error deleting doctor:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Count doctors
export const getDoctorCount = async (req, res) => {
  try {
    const count = await Doctor.countDoctors();
    res.json({ count });
  } catch (err) {
    console.error("Error counting doctors:", err);
    res.status(500).json({ message: "Server error" });
  }
};
