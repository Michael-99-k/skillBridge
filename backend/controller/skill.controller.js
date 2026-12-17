import Skill from "../models/skill.model.js";

export const getSkills = async (req, res) => {
  try {
    const skills = await Skill.find({ jobSeeker: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, skills });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const addSkill = async (req, res) => {
  try {
    const { name, level } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: "Skill name is required" });
    }
    const skill = await Skill.create({
      name: name.trim(),
      level: level || "intermediate",
      jobSeeker: req.user.id,
    });
    res.status(201).json({ success: true, skill });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const updateSkill = async (req, res) => {
  try {
    const { name, level } = req.body;
    const update = {};
    if (name !== undefined) update.name = name;
    if (level !== undefined) update.level = level;

    // Ownership enforced in the filter: _id AND jobSeeker === req.user.id
    const skill = await Skill.findOneAndUpdate(
      { _id: req.params.id, jobSeeker: req.user.id },
      update,
      { new: true }
    );
    if (!skill) {
      return res.status(404).json({ success: false, message: "Skill not found" });
    }
    res.status(200).json({ success: true, skill });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findOneAndDelete({
      _id: req.params.id,
      jobSeeker: req.user.id,
    });
    if (!skill) {
      return res.status(404).json({ success: false, message: "Skill not found" });
    }
    res.status(200).json({ success: true, message: "Skill deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};