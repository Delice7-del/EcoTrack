import { Router } from "express";
import {
  getWaste,
  createWaste,
  updateWaste,
  deleteWaste
} from "../controllers/wasteController";
import { protect } from "../middleware/authMiddleware";

const router = Router();

router.get("/", protect, getWaste);
router.post("/", protect, createWaste);
router.put("/:id", protect, updateWaste);
router.delete("/:id", protect, deleteWaste);

export default router;
