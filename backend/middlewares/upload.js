// backend/middlewares/upload.js
import multer from "multer";
import path from "path";
import fs from "fs";

// Create folder if it doesn't exist
const ensureDirExists = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

// Single storage that chooses folder by field name
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let dir = path.join(process.cwd(), "uploads"); // default

    switch (file.fieldname) {
      case "doctor_image":
        dir = path.join(process.cwd(), "uploads", "Doctor");
        break;
      case "booking_user_doc":
        dir = path.join(process.cwd(), "uploads", "Booking", "User");
        break;
      case "booking_prescription":
      case "booking_receipt":
        dir = path.join(process.cwd(), "uploads", "Booking", "Doctor");
        break;
      case "image": // generic upload route
      default:
        dir = path.join(process.cwd(), "uploads");
        break;
    }

    ensureDirExists(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9) + ext;
    cb(null, uniqueName);
  },
});

// Base multer instance
const upload = multer({ storage });

// Convenience exports
export const uploadUserDocs = upload.array("booking_user_doc", 10);
export const uploadDoctorPrescriptions = upload.array(
  "booking_prescription",
  10
);

// For routes that accept multiple fields at once (bookings)
export const multiUpload = upload.fields([
  { name: "booking_user_doc", maxCount: 10 },
  { name: "booking_prescription", maxCount: 10 },
  { name: "booking_receipt", maxCount: 1 },
]);

// Default export for generic usage (doctor image, generic upload, etc.)
export default upload;
