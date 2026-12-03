import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminSection.css";

function AdminUsers() {
  const navigate = useNavigate();

  const users =
    JSON.parse(localStorage.getItem("users")) || [];

  return (
    <div className="admin-section-page">

      <div className="admin-section-card">

        <div className="admin-section-icon">
          👥
        </div>

        <h1>Manage Users</h1>

        <p>
          View registered users and their information
          on Artify.
        </p>

        <div className="admin-users-list">

          {users.length === 0 ? (
            <p>No registered users found.</p>
          ) : (
            users.map((user) => (
              <div
                className="admin-user-card"
                key={user.id}
              >

                <h3>{user.name}</h3>

                <p>
                  <strong>Email:</strong>{" "}
                  {user.email}
                </p>

                <p>
                  <strong>Role:</strong>{" "}
                  {user.role}
                </p>

              </div>
            ))
          )}

        </div>

        <div className="admin-section-actions">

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

export default AdminUsers;