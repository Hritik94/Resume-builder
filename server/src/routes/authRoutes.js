import express from "express";
import { register, login,  updateProfile, changePassword, } from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// PUT /api/auth/profile
router.put("/profile", protect, updateProfile);

// PUT /api/auth/change-password
router.put("/change-password", protect, changePassword);

export default router;
