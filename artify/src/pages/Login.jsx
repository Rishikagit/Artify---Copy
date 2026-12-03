



import React, { useState } from "react";

import { useLocation, useNavigate } from "react-router-dom";

import users from "../data/users";

import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const location = useLocation();

  const [register, setRegister] = useState(false);

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirm, setConfirm] = useState("");

  const [errors, setErrors] = useState({});


  const handleSubmit = (e) => {

    e.preventDefault();

    const newErrors = {};

    const cleanEmail = email.trim().toLowerCase();


    /* =========================
       NAME VALIDATION
    ========================= */

    if (register && name.trim() === "") {

      newErrors.name = "Please enter your name";

    } else if (register && name.trim().length < 3) {

      newErrors.name =
        "Name must be at least 3 characters";

    }


    /* =========================
       EMAIL VALIDATION
    ========================= */

    if (cleanEmail === "") {

      newErrors.email = "Please enter your email";

    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {

      newErrors.email =
        "Please enter a valid email address";

    }


    /* =========================
       PASSWORD VALIDATION
    ========================= */

    if (password === "") {

      newErrors.password =
        "Please enter your password";

    } else if (password.length < 8) {

      newErrors.password =
        "Password must be at least 8 characters";

    } else if (!/[A-Z]/.test(password)) {

      newErrors.password =
        "Password must contain one uppercase letter";

    } else if (!/[a-z]/.test(password)) {

      newErrors.password =
        "Password must contain one lowercase letter";

    } else if (!/[0-9]/.test(password)) {

      newErrors.password =
        "Password must contain one number";

    } else if (!/[!@#$%^&*]/.test(password)) {

      newErrors.password =
        "Password must contain one special character";

    }


    /* =========================
       CONFIRM PASSWORD
    ========================= */

    if (register && confirm === "") {

      newErrors.confirm =
        "Please confirm your password";

    } else if (register && password !== confirm) {

      newErrors.confirm =
        "Passwords do not match";

    }


    /* =========================
       SHOW VALIDATION ERRORS
    ========================= */

    if (Object.keys(newErrors).length > 0) {

      setErrors(newErrors);

      return;

    }


    /* =========================
       GET USERS
    ========================= */

    const storedUsers =
      JSON.parse(localStorage.getItem("users")) || [...users];


    /* =========================
       REGISTER
    ========================= */

    if (register) {

      const alreadyExists = storedUsers.some(

        (user) =>
          user.email.toLowerCase() === cleanEmail

      );


      if (alreadyExists) {

        setErrors({

          email: "Email is already registered",

        });

        return;

      }


      /* USER REGISTRATION ONLY */

      const newUser = {

        id: Date.now(),

        name: name.trim(),

        email: cleanEmail,

        password: password,

        role: "user",

      };


      storedUsers.push(newUser);


      localStorage.setItem(

        "users",

        JSON.stringify(storedUsers)

      );


      localStorage.setItem(

        "loggedInUser",

        JSON.stringify(newUser)

      );


      localStorage.setItem(

        "isLoggedIn",

        "true"

      );


      navigate("/user-dashboard");

      return;

    }


    /* =========================
       LOGIN
    ========================= */

    const foundUser = storedUsers.find(

      (user) =>
        user.email.toLowerCase() === cleanEmail &&
        user.password === password

    );


    /* =========================
       INVALID LOGIN
    ========================= */

    if (!foundUser) {

      setErrors({

        login: "Invalid email or password ❌",

      });

      return;

    }


    /* =========================
       SAVE LOGIN
    ========================= */

    localStorage.setItem(

      "loggedInUser",

      JSON.stringify(foundUser)

    );


    localStorage.setItem(

      "isLoggedIn",

      "true"

    );


    /* =========================
       ADMIN LOGIN
    ========================= */

    if (foundUser.role === "admin") {

      navigate("/admin-dashboard");

      return;

    }


    /* =========================
       USER LOGIN
    ========================= */

    if (location.state?.from) {

      navigate(location.state.from);

    } else {

      navigate("/user-dashboard");

    }

  };


  /* =========================
     SWITCH LOGIN / REGISTER
  ========================= */

  const switchMode = () => {

    setRegister(!register);

    setName("");

    setEmail("");

    setPassword("");

    setConfirm("");

    setErrors({});

  };


  return (

    <div className="artify-login-page">

      {/* Decorative floating elements */}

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


      {/* =========================
          MAIN LOGIN CARD
      ========================= */}

      <div className="artify-login-card">


        {/* =========================
            LEFT ART SECTION
        ========================= */}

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

            <h1>

              Artify

            </h1>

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


        {/* =========================
            RIGHT FORM SECTION
        ========================= */}

        <div className="login-form-section">

          <div className="login-heading">

            <span className="login-eyebrow">

              ARTIFY COMMUNITY

            </span>

            <h2>

              {register

                ? "Create your account"

                : "Welcome back"}

            </h2>

            <p>

              {register

                ? "Join our creative community and showcase your world."

                : "Sign in to continue your creative journey."}

            </p>

          </div>


          {/* LOGIN MESSAGE */}

          {location.state?.message && !register && (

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


          <form onSubmit={handleSubmit}>


            {/* =========================
                NAME
            ========================= */}

            {register && (

              <div className="artify-field">

                <label>

                  Full Name

                </label>

                <div className="artify-input">

                  <span>👤</span>

                  <input

                    type="text"

                    placeholder="Enter your full name"

                    value={name}

                    onChange={(e) => {

                      setName(e.target.value);

                      setErrors({

                        ...errors,

                        name: "",

                      });

                    }}

                  />

                </div>

                {errors.name && (

                  <small>

                    {errors.name}

                  </small>

                )}

              </div>

            )}


            {/* =========================
                EMAIL
            ========================= */}

            <div className="artify-field">

              <label>

                Email Address

              </label>

              <div className="artify-input">

                <span>✉️</span>

                <input

                  type="email"

                  placeholder="Enter your email"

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


            {/* =========================
                PASSWORD
            ========================= */}

            <div className="artify-field">

              <label>

                Password

              </label>

              <div className="artify-input">

                <span>🔐</span>

                <input

                  type="password"

                  placeholder="Enter your password"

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


            {/* =========================
                CONFIRM PASSWORD
            ========================= */}

            {register && (

              <div className="artify-field">

                <label>

                  Confirm Password

                </label>

                <div className="artify-input">

                  <span>🔑</span>

                  <input

                    type="password"

                    placeholder="Confirm your password"

                    value={confirm}

                    onChange={(e) => {

                      setConfirm(e.target.value);

                      setErrors({

                        ...errors,

                        confirm: "",

                      });

                    }}

                  />

                </div>

                {errors.confirm && (

                  <small>

                    {errors.confirm}

                  </small>

                )}

              </div>

            )}


            {/* =========================
                SUBMIT
            ========================= */}

            <button

              type="submit"

              className="artify-login-button"

            >

              <span>

                {register

                  ? "Create Account"

                  : "Login to Artify"}

              </span>

              <span className="button-arrow">

                →

              </span>

            </button>

          </form>


          {/* =========================
              SWITCH
          ========================= */}

          <div className="login-switch">

            <span>

              {register

                ? "Already part of Artify?"

                : "New to Artify?"}

            </span>

            <button

              type="button"

              onClick={switchMode}

            >

              {register

                ? "Login"

                : "Create an account"}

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

