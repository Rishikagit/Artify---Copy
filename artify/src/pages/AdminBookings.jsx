import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminSection.css";

function AdminBookings() {
  const navigate = useNavigate();

  const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div className="admin-section-page">

      <div className="admin-section-card">

        <div className="admin-section-icon">
          📋
        </div>

        <h1>Manage Bookings</h1>

        <p>
          View and manage customer orders and bookings
          received through Artify.
        </p>

        {/* BOOKINGS */}

        {orders.length === 0 ? (
          <div className="admin-empty-message">
            <p>No bookings available yet.</p>
          </div>
        ) : (
          <div className="admin-bookings-list">

            {orders.map((order) => (
              <div
                className="admin-booking-card"
                key={order.id}
              >

                <h3>
                  Order #{order.id}
                </h3>

                <p>
                  <strong>Customer:</strong>{" "}
                  {order.userName}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {order.userEmail}
                </p>

                <p>
                  <strong>Total:</strong>{" "}
                  ₹{order.total}
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {order.createdAt}
                </p>

              </div>
            ))}

          </div>
        )}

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

export default AdminBookings;