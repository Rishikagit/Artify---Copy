import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import items from "../data/items";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCart();

  const product = items.find(
    (item) => item.id === Number(id)
  );

  // Check if product is already in wishlist
  const [isWishlisted, setIsWishlisted] = useState(() => {
    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    return wishlist.includes(Number(id));
  });

  // Wishlist function
  const handleWishlist = () => {
    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist.includes(product.id)) {

      // Remove from wishlist
      const updatedWishlist = wishlist.filter(
        (itemId) => itemId !== product.id
      );

      localStorage.setItem(
        "wishlist",
        JSON.stringify(updatedWishlist)
      );

      setIsWishlisted(false);

    } else {

      // Add to wishlist
      wishlist.push(product.id);

      localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
      );

      setIsWishlisted(true);
    }
  };

  // Product not found
  if (!product) {
    return (
      <div className="product-not-found">

        <h2>Product Not Found ❌</h2>

        <button
          onClick={() => navigate("/products")}
        >
          Back to Products
        </button>

      </div>
    );
  }

  // Add to cart
  const handleAddToCart = () => {
    addToCart(product);
    navigate("/cart");
  };

  return (
    <div className="product-details-page">

      {/* Back Button */}
      <button
        className="back-btn"
        onClick={() => navigate("/products")}
      >
        ← Back to Products
      </button>

      <div className="product-details-card">

        {/* IMAGE */}
        <div className="product-details-image">

          <img
            src={product.image}
            alt={product.name}
          />

        </div>

        {/* INFORMATION */}
        <div className="product-details-info">

          <span className="product-type">
            {product.type}
          </span>

          <h1>
            {product.name}
          </h1>

          <h2>
            ₹{product.price}
          </h2>

          <h4>
            About this artwork
          </h4>

          <p>
            {product.description}
          </p>

          <div className="product-extra-details">

            <p>
              <strong>Category:</strong>{" "}
              {product.type}
            </p>

            <p>
              <strong>Availability:</strong>{" "}
              In Stock
            </p>

            <p>
              <strong>Handmade:</strong>{" "}
              Yes 🎨
            </p>

          </div>


          {/* BUTTONS */}

          <button
            className="details-cart-btn"
            onClick={handleAddToCart}
          >
            Add to Cart 🛒
          </button>


          {/* WISHLIST BUTTON */}

          <button
            className={
              isWishlisted
                ? "wishlist-btn wishlisted"
                : "wishlist-btn"
            }
            onClick={handleWishlist}
          >
            {isWishlisted
              ? "❤️ Added to Wishlist"
              : "♡ Add to Wishlist"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;