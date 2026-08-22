import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

function ProtectedRoute({ children, allowedRoles }) {
  const { currentUser } = useContext(AppContext);
  const token = localStorage.getItem("token");

  if (!token || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    // Redirect to their default page based on role to prevent bypass
    if (currentUser.role === "admin") {
      return <Navigate to="/admin" replace />;
    }
    if (currentUser.role === "doctor") {
      return <Navigate to="/doctor-dashboard" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default ProtectedRoute;