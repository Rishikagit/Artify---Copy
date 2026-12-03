import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveProductRequest } from "../data/ProductRequests";
import "./Contact.css";

function Contact() {
  const navigate = useNavigate();

  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    const loggedInUser = JSON.parse(
      localStorage.getItem("loggedInUser")
    );

    if (!loggedInUser) {
      setError(
        "Please login first to submit a product request."
      );
      return;
    }

    if (
      !productName.trim() ||
      !category ||
      !price ||
      !description.trim()
    ) {
      setError("Please fill all the fields.");
      return;
    }

    const newRequest = {
      id: Date.now(),

      userId: loggedInUser.id,
      userName: loggedInUser.name,
      userEmail: loggedInUser.email,

      productName: productName.trim(),
      category: category,
      price: price,
      description: description.trim(),

      status: "Pending",
      createdAt: new Date().toLocaleString(),
    };

    saveProductRequest(newRequest);

    setSuccess(
      "Your product request has been submitted successfully! 🎨"
    );

    setProductName("");
    setCategory("");
    setPrice("");
    setDescription("");
  };

  return (
    <div className="contact-page">

      {/* HEADER */}

      <div className="contact-header">

        <span className="contact-small-title">
          ARTIFY MARKETPLACE
        </span>

        <h1>Sell Your Handmade Product</h1>

        <p>
          Have a beautiful handmade creation?
          Submit your product to Artify and let us
          showcase your creativity.
        </p>

      </div>

      {/* MAIN CONTENT */}

      <div className="contact-content">

        {/* LEFT SIDE */}

        <div className="contact-info-section">

          <h2>Share Your Creativity ✨</h2>

          <p>
            Artify gives artists and creators a place
            to showcase their unique handmade products.
          </p>

          <div className="contact-feature">

            <div className="contact-feature-icon">
              🎨
            </div>

            <div>
              <h3>Showcase Your Art</h3>

              <p>
                Display your handmade creations
                to Artify customers.
              </p>
            </div>

          </div>

          <div className="contact-feature">

            <div className="contact-feature-icon">
              💖
            </div>

            <div>
              <h3>Made With Love</h3>

              <p>
                Every handmade product deserves
                a place to be appreciated.
              </p>
            </div>

          </div>

          <div className="contact-feature">

            <div className="contact-feature-icon">
              📩
            </div>

            <div>
              <h3>Easy Submission</h3>

              <p>
                Submit your product details and
                our admin team will review them.
              </p>
            </div>

          </div>

        </div>

        {/* FORM */}

        <div className="contact-form-card">

          <h2>Product Request</h2>

          <p className="contact-form-subtitle">
            Tell us about the handmade product
            you would like to display on Artify.
          </p>

          {success && (
            <div className="contact-success">
              {success}
            </div>
          )}

          {error && (
            <div className="contact-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* PRODUCT NAME */}

            <div className="contact-form-group">

              <label>Product Name</label>

              <input
                type="text"
                placeholder="Enter your product name"
                value={productName}
                onChange={(e) => {
                  setProductName(e.target.value);
                  setError("");
                }}
              />

            </div>

            {/* CATEGORY */}

            <div className="contact-form-group">

              <label>Category</label>

              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setError("");
                }}
              >

                <option value="">
                  Select Product Category
                </option>

                <option value="Crochet">
                  Crochet
                </option>

                <option value="Clay">
                  Clay
                </option>

                <option value="Macrame">
                  Macrame
                </option>

                <option value="Jewellery">
                  Jewellery
                </option>

                <option value="Wall Art">
                  Wall Art
                </option>

                <option value="Lanterns">
                  Lanterns
                </option>

                <option value="Other">
                  Other
                </option>

              </select>

            </div>

            {/* PRICE */}

            <div className="contact-form-group">

              <label>Price (₹)</label>

              <input
                type="number"
                min="1"
                placeholder="Enter product price"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  setError("");
                }}
              />

            </div>

            {/* DESCRIPTION */}

            <div className="contact-form-group">

              <label>Product Description</label>

              <textarea
                placeholder="Describe your handmade product..."
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  setError("");
                }}
              />

            </div>

            {/* BUTTONS */}

            <div className="contact-buttons">

              <button
                type="submit"
                className="contact-submit-btn"
              >
                Submit Request 📩
              </button>

              <button
                type="button"
                className="contact-back-btn"
                onClick={() => navigate("/products")}
              >
                Back to Products
              </button>

            </div>

          </form>

        </div>

      </div>

      {/* PROCESS */}

      <div className="contact-bottom">

        <div>
          <span>📋</span>
          <strong>Submit</strong>
          <p>Send your product details</p>
        </div>

        <div>
          <span>🔍</span>
          <strong>Review</strong>
          <p>Our admin reviews your request</p>
        </div>

        <div>
          <span>✅</span>
          <strong>Approval</strong>
          <p>Approved products can be displayed</p>
        </div>

      </div>

    </div>
  );
}

export default Contact;