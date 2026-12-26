
import express from "express";
import { createResume, getMyResumes, getResumeById,updateResume,deleteResume,} from "../controllers/resumeController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes in this file require authentication
router.use(protect);

router.post("/", createResume);        // Create a resume
router.get("/", getMyResumes);         // Get all resumes for the logged-in user
router.get("/:id", getResumeById);    // Get a single resume by ID (only if it belongs to the logged-in user)
router.put("/:id", updateResume);     // Update a resume by ID (only if it belongs to the logged-in user)
router.delete("/:id", deleteResume);

export default router;

