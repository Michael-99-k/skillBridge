import express from "express";
import { protect, requireRole } from "../middleware/auth.middleware.js";
import {
  getSkills, addSkill, updateSkill, deleteSkill,
} from "../controller/skill.controller.js";
import {
  getProjects, addProject, updateProject, deleteProject,
} from "../controller/project.controller.js";

const router = express.Router();

// Every route below: must be logged in (protect) AND role === "jobseeker"
router.use(protect, requireRole("jobseeker"));

router.get("/skills", getSkills);
router.post("/skills", addSkill);
router.put("/skills/:id", updateSkill);
router.delete("/skills/:id", deleteSkill);

router.get("/projects", getProjects);
router.post("/projects", addProject);
router.put("/projects/:id", updateProject);
router.delete("/projects/:id", deleteProject);

export default router;