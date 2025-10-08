import { createContext, useContext, useEffect, useState, useCallback } from "react";
import api from "../api/axiosInstance";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { token, roles } = useAuth(); //  get roles also
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);

  //  Fetch cart items safely
  const fetchCart = useCallback(async () => {
    //  Stop fetching if not logged in or not a Customer
    if (!token || !roles?.includes("Customer")) {
      setCartCount(0);
      setCartItems([]);
      return;
    }

    try {
      const res = await api.get("/Cart");
      const items = res.data || [];
      setCartItems(items);
      setCartCount(items.length || 0);
    } catch (err) {
      //  Only log for debugging (avoid red console spam)
      if (err.response?.status !== 403) {
        console.error("Error fetching cart:", err);
      }
      setCartCount(0);
      setCartItems([]);
    }
  }, [token, roles]);

  //  Refresh manually
  const refreshCartCount = useCallback(async () => {
    await fetchCart();
  }, [fetchCart]);

  //  Clear on logout
  const clearCartCount = useCallback(() => {
    setCartCount(0);
    setCartItems([]);
  }, []);

  //  Initial fetch when token changes
  useEffect(() => {
    if (token) fetchCart();
  }, [token, fetchCart]);

  return (
    <CartContext.Provider
      value={{
        cartCount,
        setCartCount,
        cartItems,
        setCartItems,
        fetchCart,
        refreshCartCount,
        clearCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
export const useCartContext = () => useContext(CartContext);
