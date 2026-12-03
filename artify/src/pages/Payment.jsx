

import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Payment.css";

const Payment = () => {
  const navigate = useNavigate();
  const { cartItems } = useCart();

  // Check login before showing payment
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
      alert("Please login before making payment.");
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePayment = () => {
    alert("Payment Successful! 🎉");
    navigate("/order-success");
  };

  return (
    <div className="container py-5">

      <h1>Payment</h1>

      <h3 className="mt-3">
        Total Amount: ₹{total}
      </h3>

      <div className="mt-4">

        <h4>Select Payment Method</h4>

        <div className="mb-2">
          <input
            type="radio"
            name="payment"
            defaultChecked
          />
          <label className="ms-2">
            UPI
          </label>
        </div>

        <div className="mb-2">
          <input
            type="radio"
            name="payment"
          />
          <label className="ms-2">
            Credit / Debit Card
          </label>
        </div>

        <div className="mb-2">
          <input
            type="radio"
            name="payment"
          />
          <label className="ms-2">
            Cash on Delivery
          </label>
        </div>

      </div>

      <button
        className="btn btn-dark mt-4"
        onClick={handlePayment}
      >
        Pay Now
      </button>

    </div>
  );
};

export default Payment;


