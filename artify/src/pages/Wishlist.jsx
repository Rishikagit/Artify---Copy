
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Wishlist.css";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  const { addToCart } = useCart();

  useEffect(() => {
    const savedWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlist(savedWishlist);
  }, []);

  const removeFromWishlist = (id) => {
    const updatedWishlist = wishlist.filter(
      (item) => item.id !== id
    );

    setWishlist(updatedWishlist);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );
  };

  const handleAddToCart = (item) => {
    addToCart(item);
    alert("Product added to cart 🛒");
    navigate("/cart");
  };

  return (
    <div className="wishlist-page">
      <div className="container py-5">
        <h1 className="text-center mb-5">My Wishlist ❤️</h1>

        {wishlist.length === 0 ? (
          <div className="empty-wishlist text-center">
            <h2>Your Wishlist is Empty 💔</h2>
            <p>Add your favourite handmade products here.</p>
            <button
              className="btn btn-dark mt-3"
              onClick={() => navigate("/products")}
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map((item) => (
              <div className="wishlist-card" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="wishlist-image"
                />

                <div className="card-body">
                  <h5 className="card-title">{item.name}</h5>

                  <span className="price-badge">
                    Price: ₹{item.price}
                  </span>

                  <p className="card-text">{item.description}</p>

                  <button
                    className="btn btn-dark w-100 mb-2"
                    onClick={() => handleAddToCart(item)}
                  >
                    🛒 Add to Cart
                  </button>

                  <button
                    className="remove-link"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;