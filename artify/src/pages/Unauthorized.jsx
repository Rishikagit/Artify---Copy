import React from "react";
import { useNavigate } from "react-router-dom";

function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "40px",
      }}
    >
      <h1>Access Denied 🚫</h1>

      <p>
        You are not authorized to access this page.
      </p>

      <button
        onClick={() => navigate("/")}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          backgroundColor: "#8b5e3c",
          color: "white",
          marginTop: "15px",
        }}
      >
        Go Home
      </button>
    </div>
  );
}

export default Unauthorized;