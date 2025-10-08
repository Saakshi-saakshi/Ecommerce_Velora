import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

function ProtectedRoute({ children, rolesAllowed = [] }) {
  const { token, roles, isAuthenticated } = useAuth();
  const location = useLocation();

  // Not logged in → redirect to login
  if (!isAuthenticated || !token) {
    toast.warning("Please login to continue");
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Admin bypass: can access all routes
  if (roles.includes("Admin")) {
    return children;
  }

  // Role-based access control
  if (rolesAllowed.length > 0) {
    const hasAccess = roles.some((role) => rolesAllowed.includes(role));
    if (!hasAccess) {
      toast.error("Access denied: Restricted page");
      return <Navigate to="/" replace />; // redirect home if unauthorized
    }
  }

  // Otherwise render the protected route
  return children;
}

export default ProtectedRoute;
