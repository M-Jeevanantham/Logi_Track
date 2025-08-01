import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ProtectedRoute({ allowedRoles, children }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
    } else if (!allowedRoles.includes(role)) {
      navigate("/unauthorized", { replace: true });
    }
  }, [token, role, allowedRoles, navigate]);

  // Only render children if authorized
  if (!token || !allowedRoles.includes(role)) {
    return null;
  }

  return children;
}

export default ProtectedRoute;