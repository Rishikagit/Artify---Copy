import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { setApiCredentials } from "../services/api";
import "./Login.css";

function Login() {

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // LOGIN FUNCTION

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (loading) return;

    const newErrors = {};

    const cleanEmail = email.trim().toLowerCase();

    // EMAIL VALIDATION

    if (!cleanEmail) {

      newErrors.email = "Please enter your email";

    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {

      newErrors.email = "Please enter a valid email address";

    }

    // PASSWORD VALIDATION

    if (!password) {

      newErrors.password = "Please enter your password";

    }

    // SHOW ERRORS

    if (Object.keys(newErrors).length > 0) {

      setErrors(newErrors);
      return;

    }

    // BACKEND CONNECTION

    try {

      setLoading(true);
      setErrors({});

      const response = await fetch(
        "http://localhost:8080/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: cleanEmail,
            password: password,
          }),
        }
      );

      // INVALID LOGIN

      if (response.status === 401) {

        setErrors({
          login: "Invalid email or password ❌",
        });

        return;

      }

      if (!response.ok) {

        setErrors({
          login: "Login failed. Please try again.",
        });

        return;

      }

      const user = await response.json();

      const role = String(user.role || "").toLowerCase();

      if (role !== "admin" && role !== "user") {

        setErrors({
          login: "Invalid user role",
        });

        return;

      }

      // SET BACKEND AUTHENTICATION

      setApiCredentials(cleanEmail, password);

      // SAVE LOGIN DETAILS

      const loggedInUser = {
        id: user.userId,
        userId: user.userId,
        name: user.name,
        username: user.username,
        email: user.email,
        role: role,
      };

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(loggedInUser)
      );

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      // ADMIN LOGIN

      if (role === "admin") {

        navigate("/admin-dashboard", {
          replace: true,
        });

      } else {

        // USER LOGIN

        navigate("/user-dashboard", {
          replace: true,
        });

      }

    } catch (error) {

      console.error("Login error:", error);

      setErrors({
        login: "Backend connection failed. Please check your server.",
      });

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="artify-login-page">

      {/* DECORATIONS */}

      <div className="floating-decoration decoration-one">
        ✨
      </div>

      <div className="floating-decoration decoration-two">
        🧶
      </div>

      <div className="floating-decoration decoration-three">
        🎨
      </div>

      <div className="floating-decoration decoration-four">
        🪴
      </div>

      {/* MAIN LOGIN CARD */}

      <div className="artify-login-card">

        {/* LEFT SECTION */}

        <div className="login-art-section">

          <div className="login-art-image"></div>

          <div className="login-art-overlay"></div>

          <div className="login-art-content">

            <div className="artify-logo-circle">
              🎨
            </div>

            <span className="artify-mini-title">
              WELCOME TO
            </span>

            <h1>Artify</h1>

            <h2>
              Where every creation
              <br />
              tells a story.
            </h2>

            <p>
              Explore handmade creations,
              connect with talented artists,
              and celebrate creativity.
            </p>

            <div className="artify-divider"></div>

            <span className="artify-love">
              Handmade with Love ✨
            </span>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="login-form-section">

          <div className="login-heading">

            <span className="login-eyebrow">
              ARTIFY COMMUNITY
            </span>

            <h2>Welcome back</h2>

            <p>
              Sign in to continue your creative journey.
            </p>

          </div>

          {/* REGISTRATION SUCCESS MESSAGE */}

          {location.state?.message && (

            <div className="login-message">

              🔒 {location.state.message}

            </div>

          )}

          {/* LOGIN ERROR */}

          {errors.login && (

            <div className="login-error">

              {errors.login}

            </div>

          )}

          {/* LOGIN FORM */}

          <form
            onSubmit={handleSubmit}
            autoComplete="off"
          >

            {/* EMAIL */}

            <div className="artify-field">

              <label>Email Address</label>

              <div className="artify-input">

                <span>✉️</span>

                <input
                  type="email"
                  name="artify-login-email"
                  placeholder="Enter your email"
                  autoComplete="off"
                  value={email}
                  onChange={(e) => {

                    setEmail(e.target.value);

                    setErrors({
                      ...errors,
                      email: "",
                      login: "",
                    });

                  }}
                />

              </div>

              {errors.email && (

                <small>
                  {errors.email}
                </small>

              )}

            </div>

            {/* PASSWORD */}

            <div className="artify-field">

              <label>Password</label>

              <div className="artify-input">

                <span>🔐</span>

                <input
                  type="password"
                  name="artify-login-password"
                  placeholder="Enter your password"
                  autoComplete="off"
                  value={password}
                  onChange={(e) => {

                    setPassword(e.target.value);

                    setErrors({
                      ...errors,
                      password: "",
                      login: "",
                    });

                  }}
                />

              </div>

              {errors.password && (

                <small>
                  {errors.password}
                </small>

              )}

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="artify-login-button"
              disabled={loading}
            >

              <span>

                {loading
                  ? "Logging in..."
                  : "Login to Artify"}

              </span>

              <span className="button-arrow">
                →
              </span>

            </button>

          </form>

          {/* REGISTER LINK */}

          <div className="login-switch">

            <span>
              New to Artify?
            </span>

            <button
              type="button"
              onClick={() => navigate("/register")}
            >

              Create an account

            </button>

          </div>

          <div className="login-footer-text">

            Crafted for creators & art lovers

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;