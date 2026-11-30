import { Link } from "react-router-dom";
import { getRole, dashboardFor } from "../services/authService";

const Unauthorized = () => {
  const role = getRole();
  return (
    <div className="container my-5 text-center">
      <h1 className="display-4 fw-bold text-danger">403</h1>
      <h3>Unauthorized</h3>
      <p className="text-muted">You don't have permission to view this page.</p>
      {role && (
        <Link to={dashboardFor(role)} className="btn btn-primary mt-3">
          Go to my dashboard
        </Link>
      )}
    </div>
  );
};

export default Unauthorized;