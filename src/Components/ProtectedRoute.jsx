import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const user = useSelector((state) => state.auth.user);

  // Если пользователь не авторизован
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
