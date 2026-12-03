

import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("loggedInUser")) || {};

  return (
    <div className="dashboard-page">

      <div className="dashboard-container">

        {/* =========================
            ADMIN HERO
        ========================= */}

        <section className="dashboard-hero admin-hero">

          <div className="hero-content">

            <span className="dashboard-eyebrow">
              ✦ ARTIFY ADMIN PANEL
            </span>

            <h1>
              Welcome,
              <br />
              <span>{user.name || "Admin"}</span> 🛠️
            </h1>

            <p>
              Manage Artify's handmade marketplace,
              artists, customers, bookings and product
              requests from one beautiful workspace.
            </p>

            <button
              className="hero-button"
              onClick={() => navigate("/admin-requests")}
            >
              Review Requests
              <span>→</span>
            </button>

          </div>


          <div className="hero-art">

            <div className="hero-art-circle admin-circle">
              🛠️
            </div>

            <div className="hero-floating-card">

              <span>✦</span>

              <div>
                <strong>Artify Control</strong>
                <small>Manage your marketplace</small>
              </div>

            </div>

          </div>

        </section>


        {/* =========================
            ADMIN STATS
        ========================= */}

        <section className="dashboard-stats">

          <div className="stat-card">

            <div className="stat-icon">
              🎨
            </div>

            <div>
              <strong>Artefacts</strong>
              <span>Manage products</span>
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon">
              📋
            </div>

            <div>
              <strong>Bookings</strong>
              <span>View customer orders</span>
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon">
              👥
            </div>

            <div>
              <strong>Users</strong>
              <span>Manage customers</span>
            </div>

          </div>

        </section>


        {/* =========================
            SECTION TITLE
        ========================= */}

        <div className="dashboard-section-heading">

          <div>

            <span>
              ADMINISTRATION
            </span>

            <h2>
              Manage Artify
            </h2>

          </div>

          <div className="heading-decoration">
            ✦
          </div>

        </div>


        {/* =========================
            ADMIN ACTION CARDS
        ========================= */}

        <section className="dashboard-action-grid">


          {/* ARTEFACTS */}

          <div
            className="action-card"
            onClick={() =>
              navigate("/admin-artefacts")
            }
          >

            <div className="action-card-top">

              <div className="action-icon">
                🎨
              </div>

              <span className="card-number">
                01
              </span>

            </div>

            <h3>
              Manage Artefacts
            </h3>

            <p>
              View, organize and manage handmade
              artefacts available on Artify.
            </p>

            <button>
              Manage Artefacts
              <span>→</span>
            </button>

          </div>


          {/* BOOKINGS */}

          <div
            className="action-card"
            onClick={() =>
              navigate("/admin-bookings")
            }
          >

            <div className="action-card-top">

              <div className="action-icon">
                📋
              </div>

              <span className="card-number">
                02
              </span>

            </div>

            <h3>
              Manage Bookings
            </h3>

            <p>
              View customer purchases, bookings
              and order information.
            </p>

            <button>
              View Bookings
              <span>→</span>
            </button>

          </div>


          {/* USERS */}

          <div
            className="action-card"
            onClick={() =>
              navigate("/admin-users")
            }
          >

            <div className="action-card-top">

              <div className="action-icon">
                👥
              </div>

              <span className="card-number">
                03
              </span>

            </div>

            <h3>
              Manage Users
            </h3>

            <p>
              View registered Artify users and
              their account information.
            </p>

            <button>
              View Users
              <span>→</span>
            </button>

          </div>


          {/* REQUESTS */}

          <div
            className="action-card featured-action"
            onClick={() =>
              navigate("/admin-requests")
            }
          >

            <div className="action-card-top">

              <div className="action-icon">
                📨
              </div>

              <span className="card-number">
                04
              </span>

            </div>

            <h3>
              Product Requests
            </h3>

            <p>
              Review handmade products submitted
              by users who want to sell on Artify.
            </p>

            <button>
              Review Requests
              <span>→</span>
            </button>

          </div>


          {/* CUSTOMER ORDERS */}

          <div
            className="action-card"
            onClick={() =>
              navigate("/admin-bookings")
            }
          >

            <div className="action-card-top">

              <div className="action-icon">
                📦
              </div>

              <span className="card-number">
                05
              </span>

            </div>

            <h3>
              Order Management
            </h3>

            <p>
              Keep track of orders received through
              the Artify marketplace.
            </p>

            <button>
              Manage Orders
              <span>→</span>
            </button>

          </div>


          {/* ARTIFY STORE */}

          <div
            className="action-card"
            onClick={() =>
              navigate("/products")
            }
          >

            <div className="action-card-top">

              <div className="action-icon">
                ✨
              </div>

              <span className="card-number">
                06
              </span>

            </div>

            <h3>
              View Artify Store
            </h3>

            <p>
              Preview the customer-facing Artify
              marketplace and product collection.
            </p>

            <button>
              Visit Store
              <span>→</span>
            </button>

          </div>

        </section>


        {/* =========================
            ADMIN BANNER
        ========================= */}

        <section className="dashboard-bottom-banner admin-banner">

          <div className="banner-symbol">
            ✦
          </div>

          <div>

            <span>
              ARTIFY ADMIN
            </span>

            <h3>
              Keep creativity
              beautifully organized.
            </h3>

            <p>
              Manage artists, products and customers
              while keeping the Artify experience special.
            </p>

          </div>

          <button
            onClick={() =>
              navigate("/admin-requests")
            }
          >
            View Requests
            <span>→</span>
          </button>

        </section>

      </div>

    </div>
  );
}

export default AdminDashboard;