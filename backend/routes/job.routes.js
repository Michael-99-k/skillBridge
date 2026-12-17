import express from "express";
import { protect, requireRole } from "../middleware/auth.middleware.js";
import {
  createJob, getMyJobs, getPublishedJobs, updateJob, deleteJob,
} from "../controller/job.controller.js";

const router = express.Router();

// Public
router.get("/published", getPublishedJobs);

// Employer-only
router.use(protect, requireRole("employer"));

router.get("/mine", getMyJobs);
router.post("/", createJob);
router.put("/:id", updateJob);
router.delete("/:id", deleteJob);

export default router;