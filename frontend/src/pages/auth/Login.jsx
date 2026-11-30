import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { login, dashboardFor } from "../../services/authService";
import toast from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email.trim(), password);
      toast.success(`Welcome back, ${user.fullname || user.role}`);

      const redirectTo =
        location.state?.from?.pathname || dashboardFor(user.role);
      navigate(redirectTo, { replace: true });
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
              <div className="col-md-6 bg-primary text-white d-flex align-items-center">
                <div className="p-4 p-lg-5">
                  <h2 className="fw-bold mb-3">Welcome Back!</h2>
                  <p className="mb-0">
                    Login to your SkillBridge account and continue exploring
                    opportunities.
                  </p>
                </div>
              </div>
              <div className="col-md-6 p-4 p-lg-5">
                <div className="text-center mb-4">
                  <h3 className="fw-bold">Login</h3>
                  <p className="text-muted mb-0">
                    Enter your details to continue
                  </p>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                      type="password"
                      id="password"
                      className="form-control"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={loading}
                  >
                    {loading ? "Logging in..." : "Login"}
                  </button>
                  <div className="text-center mt-4">
                    <span className="text-muted">Don't have an account?</span>
                    <Link
                      to="/signup"
                      className="ms-2 text-decoration-none fw-semibold"
                    >
                      Register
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

export default Login;
