import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerEmployer } from "../../../services/authService";
import toast from "react-hot-toast";

const EmployerSignup = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    location: "",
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
      await registerEmployer(formData);
      toast.success("Company account created! Please log in.");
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
        <div className="col-md-10 col-lg-9">
          <div className="card border-0 shadow-sm overflow-hidden">
            <div className="row g-0">
              <div className="col-md-5 bg-primary text-white d-flex align-items-center">
                <div className="p-4 p-lg-5">
                  <h2 className="fw-bold mb-3">Hire With SkillBridge</h2>
                  <p className="mb-3">
                    Create your employer account and connect with talented
                    candidates looking for their next opportunity.
                  </p>
                </div>
              </div>

              <div className="col-md-7 p-4 p-lg-5">
                <div className="mb-4">
                  <h3 className="fw-bold">Employer Registration</h3>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="fullname" className="form-label">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="fullname"
                      className="form-control"
                      value={formData.fullname}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Company Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="phone" className="form-label">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="form-control"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="location" className="form-label">
                      Company Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      className="form-control"
                      value={formData.location}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                      type="password"
                      id="password"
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
                    {loading
                      ? "Creating Account..."
                      : "Create Employer Account"}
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

export default EmployerSignup;
