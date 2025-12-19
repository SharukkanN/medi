import * as Doctor from "../models/doctorModel.js";

// Doctor login
export const doctorSignIn = async (req, res) => {
  try {
    const { doctor_username, doctor_password } = req.body;

    const doctor = await Doctor.getDoctorByUsername(doctor_username);
    if (!doctor) return res.status(401).json({ message: "Invalid username or password" });

    // ✅ Plain password check (you can hash later)
    if (doctor.doctor_password !== doctor_password)
      return res.status(401).json({ message: "Invalid username or password" });

    // Create token (here just a dummy token for example)
    const token = `doctor-token-${doctor.doctor_id}-${Date.now()}`;

    res.json({
      doctor,
      token,
    });
  } catch (err) {
    console.error("Doctor login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
