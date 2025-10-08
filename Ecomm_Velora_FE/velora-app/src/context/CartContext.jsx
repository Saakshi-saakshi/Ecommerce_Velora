// // src/context/CartContext.jsx
// import { createContext, useContext, useEffect, useState } from "react";
// import cartApi from "../api/cartApi";
// import { toast } from "react-toastify";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cartCount, setCartCount] = useState(0);

//   // Fetch cart count once when logged in
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       setCartCount(0);
//       return;
//     }

//     async function fetchCartCount() {
//       try {
//         const res = await cartApi.getCart();
//         setCartCount(res.data.length);
//       } catch (err) {
//         console.error("Failed to fetch cart count:", err);
//       }
//     }

//     fetchCartCount();
//   }, []);

//   const refreshCartCount = async () => {
//     try {
//       const res = await cartApi.getCart();
//       setCartCount(res.data.length);
//     } catch (err) {
//       console.error("Failed to refresh cart count:", err);
//     }
//   };

//   const clearCartCount = () => setCartCount(0);

//   return (
//     <CartContext.Provider
//       value={{ cartCount, setCartCount, refreshCartCount, clearCartCount }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCartContext = () => useContext(CartContext);

// import { createContext, useContext, useEffect, useState } from "react";
// import cartApi from "../api/cartApi";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cartCount, setCartCount] = useState(0);
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     if (!token) {
//       setCartCount(0);
//       return;
//     }
//     fetchCartCount();
//   }, [token]); // ✅ now re-runs after login/logout

//   async function fetchCartCount() {
//     try {
//       const res = await cartApi.getCart();
//       setCartCount(res.data.length);
//     } catch {
//       setCartCount(0);
//     }
//   }

//   const refreshCartCount = async () => {
//     try {
//       const res = await cartApi.getCart();
//       setCartCount(res.data.length);
//     } catch {
//       setCartCount(0);
//     }
//   };

//   const clearCartCount = () => setCartCount(0);

//   return (
//     <CartContext.Provider
//       value={{ cartCount, setCartCount, refreshCartCount, clearCartCount }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCartContext = () => useContext(CartContext);

// import { createContext, useContext, useEffect, useState } from "react";
// import api from "../api/axiosInstance";
// import { useAuth } from "./AuthContext"; // ✅ to get token & user info
// import { toast } from "react-toastify";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const { token } = useAuth(); // ✅ token comes from AuthContext
//   const [cartCount, setCartCount] = useState(0);
//   const [cartItems, setCartItems] = useState([]);

//   // ✅ Fetch cart items & count
//   const fetchCart = async () => {
//     if (!token) {
//       setCartCount(0);
//       setCartItems([]);
//       return;
//     }

//     try {
//       const res = await api.get("/Cart");
//       const items = res.data || [];
//       setCartItems(items);
//       setCartCount(items.length || 0);
//     } catch (err) {
//       console.error("Error fetching cart:", err);
//       setCartCount(0);
//     }
//   };

//   // ✅ Initial load & token change
//   useEffect(() => {
//     if (token) fetchCart();
//   }, [token]);

//   // ✅ Update count from CartPage actions
//   const updateCartCount = (count) => {
//     setCartCount(count);
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cartCount,
//         setCartCount,
//         cartItems,
//         setCartItems,
//         fetchCart,
//         updateCartCount,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// // ✅ Custom hook
// export const useCart = () => useContext(CartContext);
// import { createContext, useContext, useEffect, useState } from "react";
// import api from "../api/axiosInstance";
// import { useAuth } from "./AuthContext"; // ✅ to get token & user info
// import { toast } from "react-toastify";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const { token } = useAuth(); // ✅ token comes from AuthContext
//   const [cartCount, setCartCount] = useState(0);
//   const [cartItems, setCartItems] = useState([]);

//   // ✅ Fetch cart items & count
//   const fetchCart = async () => {
//     if (!token) {
//       setCartCount(0);
//       setCartItems([]);
//       return;
//     }

//     try {
//       const res = await api.get("/Cart");
//       const items = res.data || [];
//       setCartItems(items);
//       setCartCount(items.length || 0);
//     } catch (err) {
//       console.error("Error fetching cart:", err);
//       setCartCount(0);
//     }
//   };

//   // ✅ Refresh cart count manually (used after login)
//   const refreshCartCount = async () => {
//     await fetchCart();
//   };

//   // ✅ Clear cart data (used on logout)
//   const clearCartCount = () => {
//     setCartCount(0);
//     setCartItems([]);
//   };

//   // ✅ Initial load & token change
//   useEffect(() => {
//     if (token) fetchCart();
//   }, [token]);

//   // ✅ Update count from CartPage actions
//   const updateCartCount = (count) => {
//     setCartCount(count);
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cartCount,
//         setCartCount,
//         cartItems,
//         setCartItems,
//         fetchCart,
//         updateCartCount,
//         refreshCartCount, // ✅ added
//         clearCartCount,   // ✅ added
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// // ✅ Custom hook name restored to "useCart" for CartPage.jsx compatibility
// export const useCart = () => useContext(CartContext);


//latest 
// import { createContext, useContext, useEffect, useState } from "react";
// import api from "../api/axiosInstance";
// import { useAuth } from "./AuthContext"; // ✅ to get token & user info
// import { toast } from "react-toastify";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const { token } = useAuth(); // ✅ token comes from AuthContext
//   const [cartCount, setCartCount] = useState(0);
//   const [cartItems, setCartItems] = useState([]);

//   // ✅ Fetch cart items & count
//   const fetchCart = async () => {
//     if (!token) {
//       setCartCount(0);
//       setCartItems([]);
//       return;
//     }

//     try {
//       const res = await api.get("/Cart");
//       const items = res.data || [];
//       setCartItems(items);
//       setCartCount(items.length || 0);
//     } catch (err) {
//       console.error("Error fetching cart:", err);
//       setCartCount(0);
//     }
//   };

//   // ✅ Refresh cart count manually (used after login)
//   const refreshCartCount = async () => {
//     await fetchCart();
//   };

//   // ✅ Clear cart data (used on logout)
//   const clearCartCount = () => {
//     setCartCount(0);
//     setCartItems([]);
//   };

//   // ✅ Initial load & token change
//   useEffect(() => {
//     if (token) fetchCart();
//   }, [token]);

//   // ✅ Update count from CartPage actions
//   const updateCartCount = (count) => {
//     setCartCount(count);
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cartCount,
//         setCartCount,
//         cartItems,
//         setCartItems,
//         fetchCart,
//         updateCartCount,
//         refreshCartCount,
//         clearCartCount,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// // ✅ Export both hook names for compatibility
// export const useCart = () => useContext(CartContext);
// export const useCartContext = () => useContext(CartContext);

// import { createContext, useContext, useEffect, useState, useCallback } from "react";
// import api from "../api/axiosInstance";
// import { useAuth } from "./AuthContext";
// import { toast } from "react-toastify";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const { token } = useAuth();
//   const [cartCount, setCartCount] = useState(0);
//   const [cartItems, setCartItems] = useState([]);

//   // ✅ Stable fetch function
//   const fetchCart = useCallback(async () => {
//     if (!token) {
//       setCartCount(0);
//       setCartItems([]);
//       return;
//     }

//     try {
//       const res = await api.get("/Cart");
//       const items = res.data || [];
//       setCartItems(items);
//       setCartCount(items.length || 0);
//     } catch (err) {
//       console.error("Error fetching cart:", err);
//       setCartCount(0);
//     }
//   }, [token]);

//   // ✅ Stable refresh function (wrap fetchCart)
//   const refreshCartCount = useCallback(async () => {
//     await fetchCart();
//   }, [fetchCart]);

//   const clearCartCount = useCallback(() => {
//     setCartCount(0);
//     setCartItems([]);
//   }, []);

//   // ✅ Fetch when token changes
//   useEffect(() => {
//     if (token) fetchCart();
//   }, [token, fetchCart]);

//   return (
//     <CartContext.Provider
//       value={{
//         cartCount,
//         setCartCount,
//         cartItems,
//         setCartItems,
//         fetchCart,
//         refreshCartCount,
//         clearCartCount,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);
// export const useCartContext = () => useContext(CartContext);

//final 
// import { createContext, useContext, useEffect, useState, useCallback } from "react";
// import api from "../api/axiosInstance";
// import { useAuth } from "./AuthContext";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const { token } = useAuth();
//   const [cartCount, setCartCount] = useState(0);
//   const [cartItems, setCartItems] = useState([]);

//   // ✅ Fetch cart items safely
//   const fetchCart = useCallback(async () => {
//     if (!token) {
//       setCartCount(0);
//       setCartItems([]);
//       return;
//     }

//     try {
//       const res = await api.get("/Cart");
//       const items = res.data || [];
//       setCartItems(items);
//       setCartCount(items.length || 0);
//     } catch (err) {
//       console.error("Error fetching cart:", err);
//     }
//   }, [token]);

//   // ✅ Refresh manually
//   const refreshCartCount = useCallback(async () => {
//     await fetchCart();
//   }, [fetchCart]);

//   // ✅ Clear on logout
//   const clearCartCount = useCallback(() => {
//     setCartCount(0);
//     setCartItems([]);
//   }, []);

//   // ✅ Initial fetch when token changes
//   useEffect(() => {
//     if (token) fetchCart();
//   }, [token, fetchCart]);

//   return (
//     <CartContext.Provider
//       value={{
//         cartCount,
//         setCartCount,
//         cartItems,
//         setCartItems,
//         fetchCart,
//         refreshCartCount,
//         clearCartCount,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);
// export const useCartContext = () => useContext(CartContext);

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import api from "../api/axiosInstance";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { token, roles } = useAuth(); // ✅ get roles also
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);

  // ✅ Fetch cart items safely
  const fetchCart = useCallback(async () => {
    // ⛔ Stop fetching if not logged in or not a Customer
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
      // ✅ Only log for debugging (avoid red console spam)
      if (err.response?.status !== 403) {
        console.error("Error fetching cart:", err);
      }
      setCartCount(0);
      setCartItems([]);
    }
  }, [token, roles]);

  // ✅ Refresh manually
  const refreshCartCount = useCallback(async () => {
    await fetchCart();
  }, [fetchCart]);

  // ✅ Clear on logout
  const clearCartCount = useCallback(() => {
    setCartCount(0);
    setCartItems([]);
  }, []);

  // ✅ Initial fetch when token changes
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
