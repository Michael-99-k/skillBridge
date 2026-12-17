import Project from "../models/project.model.js";

const toTechArray = (technologies) => {
  if (Array.isArray(technologies)) return technologies;
  if (!technologies) return [];
  return String(technologies)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
};

export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ jobSeeker: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, projects });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const addProject = async (req, res) => {
  try {
    const { title, description, technologies, link } = req.body;
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }
    const project = await Project.create({
      title,
      description,
      technologies: toTechArray(technologies),
      link: link || "",
      jobSeeker: req.user.id,
    });
    res.status(201).json({ success: true, project });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const updateProject = async (req, res) => {
  try {
    const { title, description, technologies, link } = req.body;
    const update = {};
    if (title !== undefined) update.title = title;
    if (description !== undefined) update.description = description;
    if (technologies !== undefined) update.technologies = toTechArray(technologies);
    if (link !== undefined) update.link = link;

    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, jobSeeker: req.user.id },
      update,
      { new: true }
    );
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }
    res.status(200).json({ success: true, project });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      jobSeeker: req.user.id,
    });
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }
    res.status(200).json({ success: true, message: "Project deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};