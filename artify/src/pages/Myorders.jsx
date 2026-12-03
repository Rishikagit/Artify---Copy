
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyOrders.css";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(savedOrders);
  }, []);

  return (
    <div className="my-orders-page">

      <div className="container py-5">

        <h1 className="text-center mb-2">
          My Orders 📦
        </h1>

        <p className="text-center orders-subtitle mb-5">
          View your Artify orders and their details.
        </p>

        {orders.length === 0 ? (

          <div className="empty-orders text-center">

            <div className="empty-icon">📦</div>

            <h2>No Orders Yet</h2>

            <p>
              You haven't placed any orders yet.
            </p>

            <button
              className="btn btn-dark mt-3"
              onClick={() => navigate("/products")}
            >
              Start Shopping
            </button>

          </div>

        ) : (

          <div className="orders-container">

            {orders.map((order) => (

              <div className="order-card" key={order.id}>

                {/* ORDER HEADER */}
                <div className="order-header">

                  <div>
                    <h5>Order #{order.id}</h5>

                    <p>
                      Placed on {order.date}
                    </p>
                  </div>

                  <span className="order-status">
                    {order.status}
                  </span>

                </div>

                {/* PRODUCTS */}
                <div className="order-products">

                  {order.items.map((item) => (

                    <div
                      className="order-product"
                      key={item.id}
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="order-product-info">

                        <h5>{item.name}</h5>

                        <p>
                          Category: {item.type}
                        </p>

                        <p>
                          Quantity: {item.quantity || 1}
                        </p>

                      </div>

                      <div className="order-price">
                        ₹{item.price * (item.quantity || 1)}
                      </div>

                    </div>

                  ))}

                </div>

                {/* ORDER FOOTER */}
                <div className="order-footer">

                  <div>
                    <strong>Total Amount</strong>
                    <h4>₹{order.total}</h4>
                  </div>

                  <div className="payment-info">
                    <span>Payment</span>
                    <strong>{order.paymentMethod}</strong>
                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default MyOrders;

