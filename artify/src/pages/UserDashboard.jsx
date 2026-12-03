import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function UserDashboard() {
  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("loggedInUser")) || {};

  return (
    <div className="dashboard-page">

      <div className="dashboard-container">

        {/* =========================
            HERO
        ========================= */}

        <section className="dashboard-hero user-hero">

          <div className="hero-content">

            <span className="dashboard-eyebrow">
              ✦ ARTIFY COMMUNITY
            </span>

            <h1>
              Welcome back,
              <br />
              <span>{user.name || "Art Lover"}</span> 👋
            </h1>

            <p>
              Discover beautiful handmade creations,
              support talented artists and make your
              collection a little more special.
            </p>

            <button
              className="hero-button"
              onClick={() => navigate("/products")}
            >
              Explore Collection
              <span>→</span>
            </button>

          </div>

          <div className="hero-art">

            <div className="hero-art-circle">
              🎨
            </div>

            <div className="hero-floating-card">
              <span>✨</span>
              <div>
                <strong>Made with Love</strong>
                <small>Handmade creations</small>
              </div>
            </div>

          </div>

        </section>


        {/* =========================
            STATS
        ========================= */}

        <section className="dashboard-stats">

          <div className="stat-card">
            <div className="stat-icon">🛍️</div>
            <div>
              <strong>My Orders</strong>
              <span>View your purchases</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">♡</div>
            <div>
              <strong>Wishlist</strong>
              <span>Your saved creations</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🛒</div>
            <div>
              <strong>My Cart</strong>
              <span>Items waiting for you</span>
            </div>
          </div>

        </section>


        {/* =========================
            SECTION TITLE
        ========================= */}

        <div className="dashboard-section-heading">

          <div>
            <span>YOUR ARTIFY SPACE</span>
            <h2>What would you like to do?</h2>
          </div>

          <div className="heading-decoration">
            ✦
          </div>

        </div>


        {/* =========================
            ACTION CARDS
        ========================= */}

        <section className="dashboard-action-grid">

          {/* PRODUCTS */}

          <div
            className="action-card"
            onClick={() => navigate("/products")}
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
              Explore Artefacts
            </h3>

            <p>
              Browse unique handmade products
              created by talented artists.
            </p>

            <button>
              Explore
              <span>→</span>
            </button>

          </div>


          {/* ORDERS */}

          <div
            className="action-card"
            onClick={() => navigate("/orders")}
          >

            <div className="action-card-top">
              <div className="action-icon">
                📦
              </div>

              <span className="card-number">
                02
              </span>
            </div>

            <h3>
              My Orders
            </h3>

            <p>
              Keep track of your purchases and
              view your previous orders.
            </p>

            <button>
              View Orders
              <span>→</span>
            </button>

          </div>


          {/* WISHLIST */}

          <div
            className="action-card"
            onClick={() => navigate("/wishlist")}
          >

            <div className="action-card-top">
              <div className="action-icon">
                ♡
              </div>

              <span className="card-number">
                03
              </span>
            </div>

            <h3>
              My Wishlist
            </h3>

            <p>
              Save the creations you love and
              come back to them anytime.
            </p>

            <button>
              View Wishlist
              <span>→</span>
            </button>

          </div>


          {/* CART */}

          <div
            className="action-card"
            onClick={() => navigate("/cart")}
          >

            <div className="action-card-top">
              <div className="action-icon">
                🛒
              </div>

              <span className="card-number">
                04
              </span>
            </div>

            <h3>
              My Cart
            </h3>

            <p>
              Your selected handmade treasures,
              ready whenever you are.
            </p>

            <button>
              Open Cart
              <span>→</span>
            </button>

          </div>


          {/* SELL ON ARTIFY */}

          <div
            className="action-card featured-action"
            onClick={() => navigate("/contact")}
          >

            <div className="action-card-top">
              <div className="action-icon">
                ✨
              </div>

              <span className="card-number">
                05
              </span>
            </div>

            <h3>
              Sell on Artify
            </h3>

            <p>
              Have something handmade?
              Send your product request to Artify.
            </p>

            <button>
              Submit Product
              <span>→</span>
            </button>

          </div>


          {/* CONTACT */}

          <div
            className="action-card"
            onClick={() => navigate("/contact")}
          >

            <div className="action-card-top">
              <div className="action-icon">
                💌
              </div>

              <span className="card-number">
                06
              </span>
            </div>

            <h3>
              Contact Artify
            </h3>

            <p>
              Want to showcase your handmade
              product? Get in touch with us.
            </p>

            <button>
              Contact Us
              <span>→</span>
            </button>

          </div>

        </section>


        {/* =========================
            BOTTOM BANNER
        ========================= */}

        <section className="dashboard-bottom-banner">

          <div className="banner-symbol">
            ✦
          </div>

          <div>
            <span>
              ARTIFY PHILOSOPHY
            </span>

            <h3>
              Every handmade piece
              has a story.
            </h3>

            <p>
              Discover something meaningful,
              one creation at a time.
            </p>
          </div>

          <button
            onClick={() => navigate("/products")}
          >
            Discover Art
            <span>→</span>
          </button>

        </section>

      </div>

    </div>
  );
}

export default UserDashboard;