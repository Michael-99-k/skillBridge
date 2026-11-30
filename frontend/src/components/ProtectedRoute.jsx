import { Navigate, useLocation } from "react-router-dom";
import { isAuthenticated, getRole } from "../services/authService";

const ProtectedRoute = ({ children, allowedRole }) => {
  const location = useLocation();

  // 1. Check if authenticated
  if (!isAuthenticated()) {
    // Redirect to login, but save the current location so we can send them back later
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. Check role
  const role = getRole();
  if (allowedRole && role !== allowedRole) {
    // Role mismatch (e.g., employer trying to access /admin)
    return <Navigate to="/unauthorized" replace />;
  }

  // 3. Authorized
  return children;
};

export default ProtectedRoute;
