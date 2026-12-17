import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const API = `${import.meta.env.VITE_API_URL}/api/v1`;

const JobPost = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    jobType: "",
    description: "",
    requirements: "",
    experience: "",
    deadline: "",
  });
  const [publishing, setPublishing] = useState(false);

  const update = (field) => (e) =>
    setFormData({ ...formData, [field]: e.target.value });

  const handlePublish = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      return toast.error("Job title and description are required");
    }

    setPublishing(true);
    try {
      const jobRes = await fetch(`${API}/jobs`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const jobData = await jobRes.json();
      
      if (!jobData.success) {
        throw new Error(jobData.message || "Failed to create job");
      }

      toast.success("Job published successfully!");
      navigate("/employer/jobs");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="p-3">
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Post a Job</h3>
        <p className="text-muted mb-0">
          Create a job opportunity for candidates on SkillBridge.
        </p>
      </div>

      <form onSubmit={handlePublish}>
        <div className="border rounded-3 p-3">
          <div className="mb-3">
            <label className="form-label">Job Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Frontend Developer"
              value={formData.title}
              onChange={update("title")}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Location</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Nairobi, Kenya"
              value={formData.location}
              onChange={update("location")}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Employment Type</label>
            <select
              className="form-select"
              value={formData.jobType}
              onChange={update("jobType")}
            >
              <option value="">Select employment type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
              <option value="Temporary">Temporary</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Job Description</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Describe the role and responsibilities..."
              value={formData.description}
              onChange={update("description")}
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Requirements</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="List the required skills and qualifications..."
              value={formData.requirements}
              onChange={update("requirements")}
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Required Experience</label>
            <select
              className="form-select"
              value={formData.experience}
              onChange={update("experience")}
            >
              <option value="">Select experience level</option>
              <option value="No experience">No experience</option>
              <option value="Less than 1 year">Less than 1 year</option>
              <option value="1-2 years">1-2 years</option>
              <option value="3-5 years">3-5 years</option>
              <option value="5+ years">5+ years</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="form-label">Application Deadline</label>
            <input
              type="date"
              className="form-control"
              value={formData.deadline}
              onChange={update("deadline")}
            />
          </div>

          <button
            type="submit"
            className="btn text-white px-4"
            style={{ backgroundColor: "#3368A0" }}
            disabled={publishing}
          >
            {publishing ? "Publishing..." : "Publish Job"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default JobPost;