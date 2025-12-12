import { Router } from "express";
import {
  getTips,
  createTip,
  updateTip,
  deleteTip
} from "../controllers/tipsController";
import { protect } from "../middleware/authMiddleware";

const router = Router();

router.get("/", protect, getTips);
router.post("/", protect, createTip);
router.put("/:id", protect, updateTip);
router.delete("/:id", protect, deleteTip);

export default router;
