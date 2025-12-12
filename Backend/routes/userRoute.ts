import { Router } from "express";
import {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
} from "../controllers/userController";
import { protect } from "../middleware/authMiddleware";
import { adminOnly } from "../middleware/user.middleware";

const router = Router();

// Admin can view all users
router.get("/", protect, adminOnly, getUsers);

// Get a single user
router.get("/:id", protect, getUser);

// Update user
router.put("/:id", protect, updateUser);

// Delete user
router.delete("/:id", protect, adminOnly, deleteUser);

export default router;
