import { createContext, useContext, useState, useEffect, useMemo } from "react";
import api from "../api/axios";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  // Check localStorage for user on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      setUser(stored ? JSON.parse(stored) : null);
    } catch (error) {
      console.error("Failed to parse stored user:", error);
    }
  }, []);

  // Fetch cart from server when user logs in
  const fetchCart = async () => {
    if (!user) {
      setCart(null);
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.get("/cart/viewcart");
      setCart(data.cart || null);
    } catch (error) {
      console.error("Failed to fetch cart:", error);
      setCart(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  const addToCart = async (sku, quantity = 1, customizations = {}) => {
    try {
      const payload = { sku, quantity };
      
      // Add customizations if provided
      if (customizations.color) {
        payload.color = customizations.color;
      }
      if (customizations.material) {
        payload.material = customizations.material;
      }
      
      await api.post("/cart/addItem", payload);
      await fetchCart();
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to add to cart",
      };
    }
  };

  const removeItem = async (sku) => {
    try {
      await api.delete(`/cart/remove/${sku}`);
      await fetchCart();
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to remove from cart",
      };
    }
  };

  const decreaseQuantity = async (sku) => {
    try {
      await api.patch(`/cart/decrease/${sku}`);
      await fetchCart();
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to update cart",
      };
    }
  };

  const clearCart = async () => {
    try {
      await api.delete("/cart/clear");
      await fetchCart();
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to clear cart",
      };
    }
  };

  const totalCount = useMemo(
    () => cart?.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0,
    [cart]
  );

  const subtotal = useMemo(
    () => cart?.totalAmount || 0,
    [cart]
  );

  const value = {
    cart,
    loading,
    totalCount,
    subtotal,
    addToCart,
    removeItem,
    decreaseQuantity,
    clearCart,
    refreshCart: fetchCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
};
