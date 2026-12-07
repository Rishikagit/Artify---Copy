import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {

  const navigate = useNavigate();

  const {
    cartItems,
    busy,
    loadCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice
  } = useCart();

  useEffect(() => {

    loadCart().catch((error) => {
      console.error(error);
      alert(error.message);
    });

  }, []);

  // Check stock availability

  const invalidStock = cartItems.some(
    (item) =>
      item.stockQuantity <= 0 ||
      item.quantity > item.stockQuantity
  );

  return (

    <div className="cart-page">

      <div className="container py-5">

        <h1 className="text-center mb-4">
          Shopping Cart 🛒
        </h1>

        {cartItems.length === 0 ? (

          <div className="text-center">

            <h3>Your cart is empty</h3>

            <button
              className="btn btn-dark mt-3"
              onClick={() => navigate("/products")}
            >
              Continue Shopping
            </button>

          </div>

        ) : (

          <div className="row">

            <div className="col-lg-8">

              {cartItems.map((item) => (

                <div
                  className="card mb-3 p-3 shadow-sm"
                  key={item.cartId}
                >

                  <div className="row align-items-center">

                    <div className="col-md-4">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="img-fluid rounded"
                        style={{
                          width: "100%",
                          height: "180px",
                          objectFit: "cover"
                        }}
                      />

                    </div>

                    <div className="col-md-8">

                      <h4>{item.name}</h4>

                      <p>Price: ₹{item.price}</p>

                      {/* STOCK STATUS */}

                      {item.stockQuantity > 0 ? (

                        <p className="text-success fw-bold">

                          Available Stock: {item.stockQuantity}

                        </p>

                      ) : (

                        <p className="text-danger fw-bold">

                          Out of Stock

                        </p>

                      )}

                      {/* QUANTITY BUTTONS */}

                      <div className="d-flex align-items-center gap-3">

                        <button
                          className="btn btn-outline-dark"
                          disabled={busy}
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                        >
                          -
                        </button>

                        <span className="fw-bold">

                          {item.quantity}

                        </span>

                        <button
                          className="btn btn-outline-dark"
                          disabled={
                            busy ||
                            item.quantity >= item.stockQuantity
                          }
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                        >
                          +
                        </button>

                      </div>

                      {/* MAXIMUM STOCK MESSAGE */}

                      {item.stockQuantity > 0 &&
                        item.quantity >= item.stockQuantity && (

                          <p className="text-danger mt-2">

                            Maximum available quantity reached

                          </p>

                      )}

                      {item.quantity > item.stockQuantity && (

                        <p className="text-danger">

                          Please reduce your quantity or remove
                          this product.

                        </p>

                      )}

                      <h5 className="mt-3">

                        Total: ₹
                        {(item.price * item.quantity).toFixed(2)}

                      </h5>

                      <button
                        className="btn btn-danger mt-2"
                        disabled={busy}
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            {/* ORDER SUMMARY */}

            <div className="col-lg-4">

              <div className="card p-4 shadow-sm">

                <h3>Order Summary</h3>

                <hr />

                <p>

                  Total Products:{" "}

                  {cartItems.reduce(
                    (total, item) =>
                      total + item.quantity,
                    0
                  )}

                </p>

                <h4>

                  Total Amount: ₹{totalPrice.toFixed(2)}

                </h4>

                {invalidStock && (

                  <p className="text-danger">

                    Some products have insufficient stock.

                  </p>

                )}

                <button
                  className="btn btn-dark w-100 mt-3"
                  disabled={busy || invalidStock}
                  onClick={() => navigate("/payment")}
                >

                  Proceed to Payment

                </button>

                <button
                  className="btn btn-outline-dark w-100 mt-3"
                  onClick={() => navigate("/products")}
                >

                  Continue Shopping

                </button>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );
}

export default Cart;