
import React from "react";
import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="container text-center py-5">

      <h1>🎉 Order Placed Successfully!</h1>

      <p className="mt-3">
        Thank you for shopping with Artify.
      </p>

      <p>
        Your handmade products will be delivered soon.
      </p>

      <button
        className="btn btn-dark mt-3"
        onClick={() => navigate("/products")}
      >
        Continue Shopping
      </button>

    </div>
  );
};

export default OrderSuccess;

