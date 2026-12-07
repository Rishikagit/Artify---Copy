import React from "react";
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children, allowedRole }) {

  const location = useLocation();

  let user = null;

  try {

    user = JSON.parse(
      localStorage.getItem("loggedInUser")
    );

  } catch (error) {

    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("isLoggedIn");

  }

  // LOGIN CHECK

  if (
    !user ||
    localStorage.getItem("isLoggedIn") !== "true"
  ) {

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

  // ROLE CHECK

  if (
    allowedRole &&
    user.role?.toLowerCase() !== allowedRole.toLowerCase()
  ) {

    return <Navigate to="/unauthorized" replace />;

  }

  return children;

}

export default ProtectedRoute;