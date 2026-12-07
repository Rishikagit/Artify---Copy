import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef
} from "react";

import { apiRequest } from "../services/api";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cartItems, setCartItems] = useState([]);
  const [busy, setBusy] = useState(false);

  const pending = useRef(false);

  // Get cart from database

  const loadCart = async () => {

    const data = await apiRequest("/cart");

    const items = data.map((item) => ({
      ...item,
      id: Number(item.productId),
      productId: Number(item.productId),
      name: item.productName,
      image: item.imageUrl,
      price: Number(item.price),
      quantity: Number(item.quantity),
      stockQuantity: Number(item.stockQuantity)
    }));

    setCartItems(items);

    return items;
  };

  useEffect(() => {

    const user = JSON.parse(
      localStorage.getItem("loggedInUser") || "null"
    );

    if (user?.role?.toLowerCase() === "user") {

      loadCart().catch(console.error);

    }

  }, []);

  // Handle cart operations

  const handleAction = async (action) => {

    if (pending.current) return false;

    pending.current = true;
    setBusy(true);

    try {

      await action();

      try {
        await loadCart();
      } catch (error) {
        console.error(error);
        alert("Cart updated. Please reopen your cart.");
      }

      return true;

    } catch (error) {

      alert(error.message);

      return false;

    } finally {

      pending.current = false;
      setBusy(false);

    }
  };

  // Add product to cart

  const addToCart = async (product) => {

    const productId = Number(
      product.productId ?? product.id
    );

    if (!Number.isSafeInteger(productId) || productId <= 0) {

      alert("Invalid product");

      return false;
    }

    return handleAction(async () => {

      // Get latest stock from backend

      const latestProduct = await apiRequest(
        `/products/${productId}`
      );

      const stock = Number(latestProduct.stockQuantity);

      const currentCart = await loadCart();

      const existingItem = currentCart.find(
        (item) => item.id === productId
      );

      const quantity = existingItem
        ? existingItem.quantity
        : 0;

      if (stock <= 0) {

        throw new Error("Product is Out of Stock");

      }

      if (quantity >= stock) {

        throw new Error(
          `Only ${stock} quantity available`
        );

      }

      await apiRequest("/cart/add", {

        method: "POST",

        body: JSON.stringify({
          productId: productId,
          quantity: 1
        })

      });

    });
  };

  // Remove product

  const removeFromCart = async (id) => {

    const item = cartItems.find(
      (item) => item.id === Number(id)
    );

    if (!item) return false;

    return handleAction(async () => {

      await apiRequest(`/cart/${item.cartId}`, {

        method: "DELETE"

      });

    });
  };

  // Increase quantity

  const increaseQuantity = async (id) => {

    return handleAction(async () => {

      const currentCart = await loadCart();

      const item = currentCart.find(
        (item) => item.id === Number(id)
      );

      if (!item) {

        throw new Error("Product not found in cart");

      }

      const product = await apiRequest(
        `/products/${item.productId}`
      );

      const stock = Number(product.stockQuantity);

      if (item.quantity >= stock) {

        throw new Error(
          stock === 0
            ? "Product is Out of Stock"
            : `Only ${stock} quantity available`
        );

      }

      await apiRequest(`/cart/${item.cartId}`, {

        method: "PUT",

        body: JSON.stringify({
          quantity: item.quantity + 1
        })

      });

    });
  };

  // Decrease quantity

  const decreaseQuantity = async (id) => {

    const item = cartItems.find(
      (item) => item.id === Number(id)
    );

    if (!item) return false;

    if (item.quantity <= 1) {

      return removeFromCart(id);

    }

    return handleAction(async () => {

      await apiRequest(`/cart/${item.cartId}`, {

        method: "PUT",

        body: JSON.stringify({
          quantity: item.quantity - 1
        })

      });

    });
  };

  // Clear cart

  const clearCart = async () => {

    return handleAction(async () => {

      await apiRequest("/cart/clear", {

        method: "DELETE"

      });

    });
  };

  // Reset cart after logout

  const resetCart = () => {

    setCartItems([]);

  };

  // Calculate total quantity

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate total price

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (

    <CartContext.Provider
      value={{
        cartItems,
        busy,
        loadCart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        resetCart,
        totalQuantity,
        totalPrice
      }}
    >

      {children}

    </CartContext.Provider>

  );
};

// Custom hook

export const useCart = () => {

  return useContext(CartContext);

};