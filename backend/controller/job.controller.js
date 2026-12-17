import Job from "../models/job.model.js";

// Employer creates a job (starts as draft, unpaid)
export const createJob = async (req, res) => {
  try {
    const {
      title,
      description,
      company,
      location,
      salary,
      jobType,
      requirements,
      experience,
      deadline,
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    const job = await Job.create({
      title,
      description,
      company,
      location,
      salary,
      jobType,
      requirements,
      experience,
      deadline: deadline || undefined,
      employer: req.user.id,
      status: "published",
      paymentStatus: "paid",
    });

    res.status(201).json({ success: true, job });
  } catch (err) {
    console.error("createJob error:", err);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

// Employer lists their own jobs
export const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ employer: req.user.id }).sort({
      createdAt: -1,
    });
    res.status(200).json({ success: true, jobs });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

// Public: only published jobs
export const getPublishedJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "published" })
      .populate("employer", "fullname company")
      .sort({ publishedAt: -1 });
    res.status(200).json({ success: true, jobs });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

// Employer updates their own job
export const updateJob = async (req, res) => {
  try {
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, employer: req.user.id },
      req.body,
      { new: true, runValidators: true },
    );
    if (!job)
      return res.status(404).json({ success: false, message: "Job not found" });
    res.status(200).json({ success: true, job });
  } catch (err) {
    console.error("updateJob error:", err);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

// Employer deletes their own job
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({
      _id: req.params.id,
      employer: req.user.id,
    });
    if (!job)
      return res.status(404).json({ success: false, message: "Job not found" });
    res.status(200).json({ success: true, message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};
