

import React from "react";
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children, allowedRole }) {
  const location = useLocation();

  const storedUser = localStorage.getItem("loggedInUser");

  let user = null;

  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    localStorage.removeItem("loggedInUser");
    user = null;
  }

  // User login nahi hai
  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{
          message: "Please login first to continue 🔒",
          from: location.pathname,
        }}
        replace
      />
    );
  }

  // Specific role required hai
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

export default ProtectedRoute;