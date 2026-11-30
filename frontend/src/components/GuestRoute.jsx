import { Navigate } from "react-router-dom";
import {
  isAuthenticated,
  getRole,
  dashboardFor,
} from "../services/authService";

const GuestRoute = ({ children }) => {
  // If the user is already logged in, don't let them see login/register
  if (isAuthenticated()) {
    // Send them to their correct dashboard based on their role
    return <Navigate to={dashboardFor(getRole())} replace />;
  }

  // If they are not logged in, let them see the page
  return children;
};

export default GuestRoute;
