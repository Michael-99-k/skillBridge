import { useNavigate } from "react-router-dom";
import { logout, getUser } from "../services/authService";
import { FaArrowRightToBracket } from "react-icons/fa6";

const DashboardNavBar = () => {
  const navigate = useNavigate();
  const user = getUser(); // Gets the full user object

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <nav className="d-flex justify-content-between align-items-center">
        <div className="text-light">
          {/* If the user has a fullname, show it. Otherwise, fallback to role. */}
          <h5 className="mb-1">Welcome, {user?.fullname || user?.role}</h5>

          {/* Show role and email */}
          <p className="mb-0" style={{ fontSize: "0.9rem", opacity: 0.8 }}>
            Role: <span className="text-capitalize">{user?.role}</span>
            {user?.email && ` | Email: ${user.email}`}
            {user?.phone && ` | Phone: ${user.phone}`}
          </p>
        </div>
        <div>
          <button
            className="btn"
            style={{ backgroundColor: "#E8E085" }}
            onClick={handleLogout}
          >
            Logout{" "}
            <span className="ms-3">
              {" "}
              <FaArrowRightToBracket />{" "}
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default DashboardNavBar;
