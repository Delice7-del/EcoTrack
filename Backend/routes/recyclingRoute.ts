import { Router } from "express";
import {
  getRecyclingPoints,
  createRecyclingPoint,
  updateRecyclingPoint,
  deleteRecyclingPoint
} from "../controllers/recyclingController";
import { protect } from "../middleware/authMiddleware";

const router = Router();

// Routes with optional auth protection
router.get("/", protect, getRecyclingPoints);
router.post("/", protect, createRecyclingPoint);
router.put("/:id", protect, updateRecyclingPoint);
router.delete("/:id", protect, deleteRecyclingPoint);

export default router;
