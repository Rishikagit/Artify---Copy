import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getProductRequests,
  updateProductRequest,
} from "../data/ProductRequests";

import "./AdminSection.css";

function AdminRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);

  const loadRequests = () => {
    setRequests(getProductRequests());
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleStatusChange = (id, status) => {
    updateProductRequest(id, status);
    loadRequests();
  };

  return (
    <div className="admin-section-page">

      <div className="admin-section-card">

        <div className="admin-section-icon">
          📨
        </div>

        <h1>Product Requests</h1>

        <p>
          Review product requests submitted by users
          who want to display their handmade products
          on Artify.
        </p>

        {/* NO REQUESTS */}

        {requests.length === 0 ? (
          <div className="admin-empty-message">

            <h3>
              No Product Requests
            </h3>

            <p>
              New requests submitted through Contact Us
              will appear here.
            </p>

          </div>
        ) : (

          <div className="admin-requests-list">

            {requests.map((request) => (

              <div
                className="admin-request-card"
                key={request.id}
              >

                <h2>
                  {request.productName}
                </h2>

                <p>
                  <strong>Seller:</strong>{" "}
                  {request.userName}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {request.userEmail}
                </p>

                <p>
                  <strong>Category:</strong>{" "}
                  {request.category}
                </p>

                <p>
                  <strong>Price:</strong>{" "}
                  ₹{request.price}
                </p>

                <p>
                  <strong>Description:</strong>{" "}
                  {request.description}
                </p>

                <p>
                  <strong>Submitted:</strong>{" "}
                  {request.createdAt}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span className="request-status">
                    {request.status}
                  </span>
                </p>

                <div className="admin-request-actions">

                  <button
                    onClick={() =>
                      handleStatusChange(
                        request.id,
                        "Approved"
                      )
                    }
                  >
                    Approve ✅
                  </button>

                  <button
                    onClick={() =>
                      handleStatusChange(
                        request.id,
                        "Rejected"
                      )
                    }
                  >
                    Reject ❌
                  </button>

                  <button
                    onClick={() =>
                      handleStatusChange(
                        request.id,
                        "Pending"
                      )
                    }
                  >
                    Pending ⏳
                  </button>

                </div>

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

export default AdminRequests;