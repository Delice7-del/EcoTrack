import { Router } from "express";
import {
  getChallenges,
  createChallenge,
  updateChallenge,
  deleteChallenge
} from "../controllers/challengeController";
import { protect } from "../middleware/authMiddleware";

const router = Router();

router.get("/", protect, getChallenges);
router.post("/", protect, createChallenge);
router.put("/:id", protect, updateChallenge);
router.delete("/:id", protect, deleteChallenge);

export default router;
