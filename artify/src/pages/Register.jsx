import { useState } from "react";
import { useNavigate } from "react-router-dom";
import users from "../data/users";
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

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    const cleanName = formData.name.trim();
    const cleanUsername = formData.username.trim();
    const cleanEmail = formData.email.trim().toLowerCase();
    const cleanPhone = formData.phone.trim();
    const cleanCity = formData.city.trim();

    if (!cleanName) {
      newErrors.name = "Full name is required";
    } else if (cleanName.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!cleanUsername) {
      newErrors.username = "Username is required";
    } else if (cleanUsername.length < 3) {
      newErrors.username =
        "Username must be at least 3 characters";
    } else if (!/^[a-zA-Z0-9_]+$/.test(cleanUsername)) {
      newErrors.username =
        "Username can contain letters, numbers and _ only";
    }

    if (!cleanEmail) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!cleanPhone) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9][0-9]{9}$/.test(cleanPhone)) {
      newErrors.phone =
        "Enter a valid 10-digit Indian mobile number";
    }

    if (!cleanCity) {
      newErrors.city = "City is required";
    } else if (cleanCity.length < 2) {
      newErrors.city = "Please enter a valid city";
    }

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

    const savedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const allUsers = [...users, ...savedUsers];

    const existingEmail = allUsers.find(
      (user) =>
        user.email &&
        user.email.toLowerCase() === cleanEmail
    );

    if (existingEmail) {
      setErrors({
        email: "This email is already registered",
      });
      return;
    }

    const existingUsername = allUsers.find(
      (user) =>
        user.username &&
        user.username.toLowerCase() ===
          cleanUsername.toLowerCase()
    );

    if (existingUsername) {
      setErrors({
        username: "This username is already taken",
      });
      return;
    }

    // NEW ACCOUNT IS ALWAYS A USER
    const newUser = {
      id: Date.now(),
      name: cleanName,
      username: cleanUsername,
      email: cleanEmail,
      phone: cleanPhone,
      city: cleanCity,
      password: formData.password,
      role: "user",
    };

    const updatedUsers = [
      ...savedUsers,
      newUser,
    ];

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    navigate("/login", {
      state: {
        message:
          "Registration successful! Please login to continue.",
      },
    });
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

            <h1>
              Artify
            </h1>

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

            <h2>
              Join Artify
            </h2>

            <p>
              Tell us a little about yourself
              to get started.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="register-two-columns">

              <div className="register-field">

                <label>
                  Full Name
                </label>

                <div className="register-input">

                  <span>👤</span>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                  />

                </div>

                {errors.name && (
                  <p className="register-error">
                    {errors.name}
                  </p>
                )}

              </div>

              <div className="register-field">

                <label>
                  Username
                </label>

                <div className="register-input">

                  <span>@</span>

                  <input
                    type="text"
                    name="username"
                    placeholder="Choose username"
                    value={formData.username}
                    onChange={handleChange}
                  />

                </div>

                {errors.username && (
                  <p className="register-error">
                    {errors.username}
                  </p>
                )}

              </div>

            </div>

            <div className="register-field">

              <label>
                Email Address
              </label>

              <div className="register-input">

                <span>✉️</span>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your Gmail"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>

              {errors.email && (
                <p className="register-error">
                  {errors.email}
                </p>
              )}

            </div>

            <div className="register-two-columns">

              <div className="register-field">

                <label>
                  Phone Number
                </label>

                <div className="register-input">

                  <span>📱</span>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="10-digit number"
                    maxLength="10"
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

              <div className="register-field">

                <label>
                  City
                </label>

                <div className="register-input">

                  <span>📍</span>

                  <input
                    type="text"
                    name="city"
                    placeholder="Your city"
                    value={formData.city}
                    onChange={handleChange}
                  />

                </div>

                {errors.city && (
                  <p className="register-error">
                    {errors.city}
                  </p>
                )}

              </div>

            </div>

            <div className="register-field">

              <label>
                Password
              </label>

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

            <div className="register-field">

              <label>
                Confirm Password
              </label>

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

            <button
              type="submit"
              className="register-button"
            >
              <span>
                Create My Account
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