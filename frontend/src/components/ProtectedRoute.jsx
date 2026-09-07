import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Unauthorized from "../pages/Unauthorized";

function ProtectedRoute({ children, allowedRoles }) {
  const { currentUser } = useContext(AppContext);
  const token = localStorage.getItem("token");

  if (!token || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0) {
    const userRole = (currentUser.role || "").toLowerCase();
    const normalizedAllowed = allowedRoles.map(r => r.toLowerCase());

    const isAuthorized = normalizedAllowed.some(role => {
      if (role === "patient" || role === "user") return userRole === "patient" || userRole === "user";
      if (role === "admin" || role === "system_admin") return userRole === "admin" || userRole === "system_admin";
      return userRole === role;
    });

    if (!isAuthorized) {
      return <Unauthorized />;
    }
  }

  return children;
}

export default ProtectedRoute;