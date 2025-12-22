import { createContext, useContext, useState, useEffect, useMemo } from "react";
import api from "../api/axios";

const CartContext = createContext(null);

const CART_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes for cart (more frequent changes)

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [cartCacheTime, setCartCacheTime] = useState(null);
  const [isFetchingCart, setIsFetchingCart] = useState(false);

  // Check localStorage for user on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      setUser(stored ? JSON.parse(stored) : null);
    } catch (error) {
      console.error("Failed to parse stored user:", error);
    }
  }, []);

  // Check if cart cache is still valid
  const isCartCacheValid = () => {
    if (!cartCacheTime) return false;
    return Date.now() - cartCacheTime < CART_CACHE_DURATION;
  };

  // Fetch cart from server when user logs in (with caching)
  const fetchCart = async (forceRefresh = false) => {
    if (!user) {
      setCart(null);
      return;
    }

    // If cache is valid and not forcing refresh, skip the API call
    if (!forceRefresh && isCartCacheValid()) {
      return;
    }

    // Prevent duplicate simultaneous requests
    if (isFetchingCart) return;

    setIsFetchingCart(true);
    setLoading(true);
    try {
      const { data } = await api.get("/cart/viewcart");
      setCart(data.cart || null);
      setCartCacheTime(Date.now());
    } catch (error) {
      console.error("Failed to fetch cart:", error);
      setCart(null);
    } finally {
      setLoading(false);
      setIsFetchingCart(false);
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
      // Force refresh since cart changed
      await fetchCart(true);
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
      // Force refresh since cart changed
      await fetchCart(true);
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
      // Force refresh since cart changed
      await fetchCart(true);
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
      // Force refresh since cart changed
      await fetchCart(true);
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
    refreshCart: (force) => fetchCart(force),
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
