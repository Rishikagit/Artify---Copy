import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminSection.css";

function AdminArtefacts() {
  const navigate = useNavigate();

  return (
    <div className="admin-section-page">

      <div className="admin-section-card">

        <div className="admin-section-icon">
          🎨
        </div>

        <h1>Manage Artefacts</h1>

        <p>
          Manage and organize the artworks available
          on the Artify website.
        </p>

        <div className="admin-section-actions">

          <button
            onClick={() => navigate("/products")}
          >
            View Products
          </button>

          <button
            className="back-btn"
            onClick={() =>
              navigate("/admin-dashboard")
            }
          >
            Back to Dashboard
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminArtefacts;