import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const API = `${import.meta.env.VITE_API_URL}/api/v1`;

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadJobs = async () => {
    try {
      const res = await fetch(`${API}/jobs/mine`, {
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        setJobs(data.jobs);
      } else {
        toast.error(data.message || "Failed to load jobs");
      }
    } catch {
      toast.error("Error loading jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job?")) return;
    try {
      const res = await fetch(`${API}/jobs/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        setJobs(jobs.filter((j) => j._id !== id));
        toast.success("Job deleted");
      } else {
        toast.error(data.message || "Delete failed");
      }
    } catch {
      toast.error("Error deleting job");
    }
  };

  if (loading) return <div className="p-3">Loading jobs...</div>;

  return (
    <div className="p-3">
      <div className="mb-4">
        <h3 className="fw-bold mb-1">My Jobs</h3>
        <p className="text-muted mb-0">
          View and manage all your posted jobs.
        </p>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Job Title</th>
              <th>Location</th>
              <th>Employment Type</th>
              <th>Experience</th>
              <th>Deadline</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {jobs.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-5">
                  <h6 className="fw-semibold">No jobs available</h6>
                  <p className="text-muted small mb-0">
                    Your posted jobs will appear here.
                  </p>
                </td>
              </tr>
            ) : (
              jobs.map((job, index) => (
                <tr key={job._id}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{job.title}</td>
                  <td>{job.location || "—"}</td>
                  <td>{job.jobType || "—"}</td>
                  <td>{job.experience || "—"}</td>
                  <td>
                    {job.deadline
                      ? new Date(job.deadline).toLocaleDateString()
                      : "—"}
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(job._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobList;