import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerJobSeeker } from "../../../services/authService";
import toast from "react-hot-toast";

const JobSeeker = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registerJobSeeker(formData);
      toast.success("Account created successfully! Please log in.");
      navigate("/login");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-9 col-lg-8">
          <div className="card border-0 shadow-sm overflow-hidden">
            <div className="row g-0">
              {/* Left Side */}
              <div className="col-md-5 bg-primary text-white d-flex align-items-center">
                <div className="p-4 p-lg-5">
                  <h2 className="fw-bold mb-3">Join SkillBridge</h2>
                  <p className="mb-3">
                    Create your Job Seeker account and discover opportunities
                    that match your skills and experience.
                  </p>
                  <p className="mb-0">
                    Build your profile, apply for jobs, and get discovered by
                    employers.
                  </p>
                </div>
              </div>

              {/* Registration Form */}
              <div className="col-md-7 p-4 p-lg-5">
                <div className="mb-4">
                  <h3 className="fw-bold">Job Seeker Registration</h3>
                  <p className="text-muted mb-0">
                    Create your account to get started.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  {/* Full Name */}
                  <div className="mb-3">
                    <label htmlFor="fullname" className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullname"
                      placeholder="e.g. James Burton"
                      className="form-control"
                      value={formData.fullname}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="e.g. james@gmail.com"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="mb-3">
                    <label htmlFor="phone" className="form-label">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="e.g. +254709090909"
                      className="form-control"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Password */}
                  <div className="mb-4">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                      type="password"
                      id="password"
                      placeholder="Create a password (min 8 characters)"
                      className="form-control"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength="8"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={loading}
                  >
                    {loading ? "Creating Account..." : "Create Account"}
                  </button>

                  <div className="text-center mt-4">
                    <span className="text-muted">Already have an account?</span>
                    <Link
                      to="/login"
                      className="ms-2 text-decoration-none fw-semibold"
                    >
                      Login
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobSeeker;
