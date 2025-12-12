import { Router } from "express";
import {
  getActivities,
  createActivity,
  updateActivity,
  deleteActivity
} from "../controllers/activityController";
import { protect } from "../middleware/authMiddleware";

const router = Router();

router.get("/", protect, getActivities);
router.post("/", protect, createActivity);
router.put("/:id", protect, updateActivity);
router.delete("/:id", protect, deleteActivity);

export default router;
