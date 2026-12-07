import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function RegisterUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    city: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
      register: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const newErrors = {};

    const cleanName = formData.name.trim();
    const cleanUsername = formData.username.trim();
    const cleanEmail = formData.email.trim().toLowerCase();
    const cleanPhone = formData.phone.trim();
    const cleanCity = formData.city.trim();

    // NAME VALIDATION
    if (!cleanName) {
      newErrors.name = "Full name is required";
    } else if (cleanName.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    // USERNAME VALIDATION
    if (!cleanUsername) {
      newErrors.username = "Username is required";
    } else if (cleanUsername.length < 3) {
      newErrors.username =
        "Username must be at least 3 characters";
    } else if (!/^[a-zA-Z0-9_]+$/.test(cleanUsername)) {
      newErrors.username =
        "Username can contain letters, numbers and _ only";
    }

    // EMAIL VALIDATION
    if (!cleanEmail) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      newErrors.email = "Please enter a valid email address";
    }

    // PHONE VALIDATION
    if (!cleanPhone) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9][0-9]{9}$/.test(cleanPhone)) {
      newErrors.phone =
        "Enter a valid 10-digit Indian mobile number";
    }

    // CITY VALIDATION
    if (!cleanCity) {
      newErrors.city = "City is required";
    } else if (cleanCity.length < 2) {
      newErrors.city = "Please enter a valid city";
    }

    // PASSWORD VALIDATION
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password =
        "Password must be at least 8 characters";
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password =
        "Password must contain an uppercase letter";
    } else if (!/[a-z]/.test(formData.password)) {
      newErrors.password =
        "Password must contain a lowercase letter";
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password =
        "Password must contain a number";
    } else if (!/[!@#$%^&*]/.test(formData.password)) {
      newErrors.password =
        "Password must contain a special character";
    }

    // CONFIRM PASSWORD VALIDATION
    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // BACKEND CONNECTION
    try {
      setLoading(true);
      setErrors({});

      const response = await fetch(
        "http://localhost:8080/api/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: cleanName,
            username: cleanUsername,
            email: cleanEmail,
            phoneNumber: cleanPhone,
            city: cleanCity,
            password: formData.password,
          }),
        }
      );

      // DUPLICATE EMAIL OR USERNAME
      if (response.status === 409) {
        setErrors({
          register: "Email or username already registered",
        });
        return;
      }

      // INVALID DETAILS
      if (response.status === 400) {
        setErrors({
          register: "Please enter valid registration details",
        });
        return;
      }

      // REGISTRATION FAILED
      if (!response.ok) {
        setErrors({
          register: "Registration failed. Please try again.",
        });
        return;
      }

      // REGISTRATION SUCCESSFUL
      navigate("/login", {
        state: {
          message:
            "Registration successful! Please login to continue.",
        },
      });

    } catch (error) {
      console.error("Registration error:", error);

      setErrors({
        register:
          "Backend connection failed. Please check your server.",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      <div className="register-decoration decoration-one">
        ✨
      </div>

      <div className="register-decoration decoration-two">
        🧶
      </div>

      <div className="register-decoration decoration-three">
        🎨
      </div>

      <div className="register-decoration decoration-four">
        🪴
      </div>

      <div className="register-card">

        <div className="register-art-section">

          <div className="register-art-image"></div>

          <div className="register-art-overlay"></div>

          <div className="register-art-content">

            <div className="register-logo">
              🎨
            </div>

            <span className="register-small-title">
              WELCOME TO ARTIFY
            </span>

            <h1>Artify</h1>

            <h2>
              Discover art.
              <br />
              Support creativity.
            </h2>

            <p>
              Create your Artify account and
              discover beautiful handmade creations
              from talented artists.
            </p>

            <div className="register-line"></div>

            <span className="register-tagline">
              Handmade with Love ✨
            </span>

          </div>
        </div>

        <div className="register-form-section">

          <div className="register-heading">

            <span className="register-eyebrow">
              CREATE YOUR ACCOUNT
            </span>

            <h2>Join Artify</h2>

            <p>
              Tell us a little about yourself
              to get started.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="register-two-columns">

              {/* FULL NAME */}

              <div className="register-field">

                <label>Full Name</label>

                <div className="register-input">

                  <span>👤</span>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={100}
                  />

                </div>

                {errors.name && (
                  <p className="register-error">
                    {errors.name}
                  </p>
                )}

              </div>

              {/* USERNAME */}

              <div className="register-field">

                <label>Username</label>

                <div className="register-input">

                  <span>@</span>

                  <input
                    type="text"
                    name="username"
                    placeholder="Choose username"
                    value={formData.username}
                    onChange={handleChange}
                    maxLength={50}
                  />

                </div>

                {errors.username && (
                  <p className="register-error">
                    {errors.username}
                  </p>
                )}

              </div>

            </div>

            {/* EMAIL */}

            <div className="register-field">

              <label>Email Address</label>

              <div className="register-input">

                <span>✉️</span>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your Gmail"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={150}
                />

              </div>

              {errors.email && (
                <p className="register-error">
                  {errors.email}
                </p>
              )}

            </div>

            <div className="register-two-columns">

              {/* PHONE NUMBER */}

              <div className="register-field">

                <label>Phone Number</label>

                <div className="register-input">

                  <span>📱</span>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="10-digit number"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleChange}
                  />

                </div>

                {errors.phone && (
                  <p className="register-error">
                    {errors.phone}
                  </p>
                )}

              </div>

              {/* CITY */}

              <div className="register-field">

                <label>City</label>

                <div className="register-input">

                  <span>📍</span>

                  <input
                    type="text"
                    name="city"
                    placeholder="Your city"
                    value={formData.city}
                    onChange={handleChange}
                    maxLength={100}
                  />

                </div>

                {errors.city && (
                  <p className="register-error">
                    {errors.city}
                  </p>
                )}

              </div>

            </div>

            {/* PASSWORD */}

            <div className="register-field">

              <label>Password</label>

              <div className="register-input">

                <span>🔐</span>

                <input
                  type="password"
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                />

              </div>

              {errors.password && (
                <p className="register-error">
                  {errors.password}
                </p>
              )}

            </div>

            {/* CONFIRM PASSWORD */}

            <div className="register-field">

              <label>Confirm Password</label>

              <div className="register-input">

                <span>🔑</span>

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />

              </div>

              {errors.confirmPassword && (
                <p className="register-error">
                  {errors.confirmPassword}
                </p>
              )}

            </div>

            <div className="password-hint">

              <span>✦</span>

              <p>
                Use 8+ characters with uppercase,
                lowercase, number and special character.
              </p>

            </div>

            {/* BACKEND ERROR MESSAGE */}

            {errors.register && (
              <p className="register-error">
                {errors.register}
              </p>
            )}

            {/* REGISTER BUTTON */}

            <button
              type="submit"
              className="register-button"
              disabled={loading}
            >

              <span>
                {loading
                  ? "Creating Account..."
                  : "Create My Account"}
              </span>

              <span className="register-arrow">
                →
              </span>

            </button>

          </form>

          <div className="register-login">

            <span>
              Already have an account?
            </span>

            <button
              type="button"
              onClick={() => navigate("/login")}
            >
              Login
            </button>

          </div>

          <div className="register-bottom">
            Crafted for creators & art lovers ❤️
          </div>

        </div>
      </div>
    </div>
  );
}

export default RegisterUser;