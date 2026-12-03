
import React, { useState } from "react";
import items from "../data/items";
import "./Products.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Products() {
  const navigate = useNavigate();

  const [category, setCategory] = useState("All");

  const { addToCart } = useCart();

  const categories = [
    "All",
    ...new Set(items.map((item) => item.type))
  ];

  const filteredProducts =
    category === "All"
      ? items
      : items.filter((item) => item.type === category);

  // ADD TO WISHLIST
  const addToWishlist = (item) => {
    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const alreadyExists = wishlist.some(
      (product) => product.id === item.id
    );

    if (!alreadyExists) {
      wishlist.push(item);

      localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
      );

      alert("Added to Wishlist ❤️");
    } else {
      alert("Already in Wishlist ❤️");
    }
  };

  return (
    <div className="products-page">

      {/* Heading */}
      <div className="container text-center py-5">
        <h1>Our Handmade Products 🎨</h1>

        <p>
          Discover beautiful handmade artefacts crafted with love.
        </p>
      </div>

      {/* Category Buttons */}
      <div className="container text-center mb-4">

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={
              category === cat
                ? "btn btn-dark m-1"
                : "btn btn-outline-dark m-1"
            }
          >
            {cat}
          </button>
        ))}

      </div>

      {/* Product Cards */}
      <div className="container pb-5">

        <div className="row g-4">

          {filteredProducts.map((item) => (

            <div
              className="col-md-6 col-lg-4 col-xl-3"
              key={item.id}
            >

              {/* CLICKABLE PRODUCT CARD */}
              <div
                className="card product-card h-100"
                onClick={() =>
                  navigate(`/product/${item.id}`)
                }
                style={{ cursor: "pointer" }}
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top product-image"
                />

                <div className="card-body">

                  <span className="badge bg-secondary mb-2">
                    {item.type}
                  </span>

                  <h5 className="card-title">
                    {item.name}
                  </h5>

                  <p className="card-text">
                    {item.description}
                  </p>

                  <h5>₹{item.price}</h5>

                  {/* ADD TO WISHLIST */}
                  <button
                    className="btn wishlist-btn w-100 mb-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToWishlist(item);
                    }}
                  >
                    ❤️ Add to Wishlist
                  </button>

                  {/* ADD TO CART */}
                  <button
                    className="btn btn-dark w-100"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(item);
                      navigate("/cart");
                    }}
                  >
                    Add to Cart
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Products;

