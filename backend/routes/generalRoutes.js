import express from "express";
import {
  createGeneral,
  getAllGeneral,
  getGeneralById,
  updateGeneral,
  deleteGeneral
} from "../controllers/generalController.js";

const router = express.Router();

router.post("/", createGeneral);       // Create
router.get("/", getAllGeneral);        // Get all
router.get("/:id", getGeneralById);    // Get one
router.put("/:id", updateGeneral);     // Update
router.delete("/:id", deleteGeneral);  // Delete

export default router;
