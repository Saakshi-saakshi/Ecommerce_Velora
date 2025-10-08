// import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
// import api from "../api/axiosInstance";

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   // Load from localStorage (initial state)
//   const [token, setToken] = useState(() => localStorage.getItem("token"));
//   const [username, setUsername] = useState(() => localStorage.getItem("username") || "");
//   const [roles, setRoles] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("roles")) || [];
//     } catch {
//       return [];
//     }
//   });
//   const [expiration, setExpiration] = useState(() => {
//     const e = localStorage.getItem("expiration");
//     return e ? new Date(e) : null;
//   });
//   const [userProfile, setUserProfile] = useState(null);

//   // Derived state
//   const isAuthenticated =
//     Boolean(token && expiration && new Date(expiration) > new Date());

//   // 🔸 Auto logout on token expiration
//   useEffect(() => {
//     let timer;
//     if (token && expiration) {
//       const ms = new Date(expiration).getTime() - Date.now();
//       if (ms <= 0) {
//         logout();
//       } else {
//         timer = setTimeout(logout, ms);
//       }
//     }
//     return () => timer && clearTimeout(timer);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [token, expiration]);

//   // 🔸 Login function (Fixed JSON casing)
//   const login = useCallback(async (email, password) => {
//     try {
//       // ⚠️ Fix: backend expects PascalCase keys ("Email", "Password")
//       const res = await api.post("/Auth/login", {
//         Email: email,
//         Password: password,
//       });

//       // Extract values safely
//       const {
//         token: tkn,
//         expiration: exp,
//         username: uname,
//         fullName,
//         roles: r,
//       } = res.data;

//       // Store in localStorage
//       localStorage.setItem("token", tkn);
//       localStorage.setItem("expiration", exp);
//       localStorage.setItem("username", uname);
//       localStorage.setItem("fullName", fullName || "");
//       localStorage.setItem("roles", JSON.stringify(r || []));

//       // Update React state
//       setToken(tkn);
//       setExpiration(exp ? new Date(exp) : null);
//       setUsername(uname || "");
//       setRoles(r || []);

//       // Fetch profile (optional)
//       try {
//         const profileRes = await api.get("/Auth/profile", {
//           headers: { Authorization: `Bearer ${tkn}` },
//         });
//         setUserProfile(profileRes.data);
//       } catch {
//         setUserProfile(null);
//       }

//       return { success: true };
//     } catch (err) {
//       const msg =
//         err?.response?.data?.message ||
//         err?.response?.data?.Message ||
//         err?.message ||
//         "Login failed";
//       console.error("❌ Login error:", msg);
//       return { success: false, error: msg };
//     }
//   }, []);

//   // 🔸 Logout function
//   const logout = useCallback(() => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("expiration");
//     localStorage.removeItem("username");
//     localStorage.removeItem("fullName");
//     localStorage.removeItem("roles");

//     setToken(null);
//     setExpiration(null);
//     setUsername("");
//     setRoles([]);
//     setUserProfile(null);

//     // ✅ Redirect to home after logout
//   window.location.href = "/";
//   }, []);

//   // 🔸 Fetch profile manually
//   const getProfile = useCallback(async () => {
//     try {
//       const res = await api.get("/Auth/profile");
//       setUserProfile(res.data);
//       return { success: true, data: res.data };
//     } catch (err) {
//       return { success: false, error: err };
//     }
//   }, []);

//   const value = {
//     token,
//     username,
//     roles,
//     expiration,
//     userProfile,
//     isAuthenticated,
//     login,
//     logout,
//     getProfile,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// // Custom hook
// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used inside an AuthProvider");
//   return context;
// }

// import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
// import api from "../api/axiosInstance";
// import { useCartContext } from "./CartContext"; // ✅ added for cart sync

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const { refreshCartCount, clearCartCount } = useCartContext(); // ✅ used here

//   // Load from localStorage (initial state)
//   const [token, setToken] = useState(() => localStorage.getItem("token"));
//   const [username, setUsername] = useState(() => localStorage.getItem("username") || "");
//   const [roles, setRoles] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("roles")) || [];
//     } catch {
//       return [];
//     }
//   });
//   const [expiration, setExpiration] = useState(() => {
//     const e = localStorage.getItem("expiration");
//     return e ? new Date(e) : null;
//   });
//   const [userProfile, setUserProfile] = useState(null);

//   // Derived state
//   const isAuthenticated =
//     Boolean(token && expiration && new Date(expiration) > new Date());

//   // 🔸 Auto logout on token expiration
//   useEffect(() => {
//     let timer;
//     if (token && expiration) {
//       const ms = new Date(expiration).getTime() - Date.now();
//       if (ms <= 0) {
//         logout();
//       } else {
//         timer = setTimeout(logout, ms);
//       }
//     }
//     return () => timer && clearTimeout(timer);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [token, expiration]);

//   // 🔸 Login function (Fixed JSON casing + cart refresh)
//   const login = useCallback(async (email, password) => {
//     try {
//       // ✅ backend expects PascalCase keys
//       const res = await api.post("/Auth/login", {
//         Email: email,
//         Password: password,
//       });

//       const {
//         token: tkn,
//         expiration: exp,
//         username: uname,
//         fullName,
//         roles: r,
//       } = res.data;

//       // Store in localStorage
//       localStorage.setItem("token", tkn);
//       localStorage.setItem("expiration", exp);
//       localStorage.setItem("username", uname);
//       localStorage.setItem("fullName", fullName || "");
//       localStorage.setItem("roles", JSON.stringify(r || []));

//       // Update React state
//       setToken(tkn);
//       setExpiration(exp ? new Date(exp) : null);
//       setUsername(uname || "");
//       setRoles(r || []);

//       // Fetch profile (optional)
//       try {
//         const profileRes = await api.get("/Auth/profile", {
//           headers: { Authorization: `Bearer ${tkn}` },
//         });
//         setUserProfile(profileRes.data);
//       } catch {
//         setUserProfile(null);
//       }

//       // ✅ refresh cart count immediately after login
//       await refreshCartCount();

//       return { success: true };
//     } catch (err) {
//       const msg =
//         err?.response?.data?.message ||
//         err?.response?.data?.Message ||
//         err?.message ||
//         "Login failed";
//       console.error("❌ Login error:", msg);
//       return { success: false, error: msg };
//     }
//   }, [refreshCartCount]);

//   // 🔸 Logout function
//   const logout = useCallback(() => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("expiration");
//     localStorage.removeItem("username");
//     localStorage.removeItem("fullName");
//     localStorage.removeItem("roles");

//     setToken(null);
//     setExpiration(null);
//     setUsername("");
//     setRoles([]);
//     setUserProfile(null);

//     clearCartCount(); // ✅ clear cart count on logout

//     // ✅ Redirect to home
//     window.location.href = "/";
//   }, [clearCartCount]);

//   // 🔸 Fetch profile manually
//   const getProfile = useCallback(async () => {
//     try {
//       const res = await api.get("/Auth/profile");
//       setUserProfile(res.data);
//       return { success: true, data: res.data };
//     } catch (err) {
//       return { success: false, error: err };
//     }
//   }, []);

//   const value = {
//     token,
//     username,
//     roles,
//     expiration,
//     userProfile,
//     isAuthenticated,
//     login,
//     logout,
//     getProfile,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// // Custom hook
// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used inside an AuthProvider");
//   return context;
// }

// import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
// import api from "../api/axiosInstance";
// import { useCartContext } from "./CartContext"; // ✅ fixed: now exists

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const { refreshCartCount, clearCartCount } = useCartContext(); // ✅ used here

//   // Load from localStorage (initial state)
//   const [token, setToken] = useState(() => localStorage.getItem("token"));
//   const [username, setUsername] = useState(() => localStorage.getItem("username") || "");
//   const [roles, setRoles] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("roles")) || [];
//     } catch {
//       return [];
//     }
//   });
//   const [expiration, setExpiration] = useState(() => {
//     const e = localStorage.getItem("expiration");
//     return e ? new Date(e) : null;
//   });
//   const [userProfile, setUserProfile] = useState(null);

//   // Derived state
//   const isAuthenticated =
//     Boolean(token && expiration && new Date(expiration) > new Date());

//   // 🔸 Auto logout on token expiration
//   useEffect(() => {
//     let timer;
//     if (token && expiration) {
//       const ms = new Date(expiration).getTime() - Date.now();
//       if (ms <= 0) {
//         logout();
//       } else {
//         timer = setTimeout(logout, ms);
//       }
//     }
//     return () => timer && clearTimeout(timer);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [token, expiration]);

//   // 🔸 Login function (Fixed JSON casing + cart refresh)
//   const login = useCallback(async (email, password) => {
//     try {
//       // ✅ backend expects PascalCase keys
//       const res = await api.post("/Auth/login", {
//         Email: email,
//         Password: password,
//       });

//       const {
//         token: tkn,
//         expiration: exp,
//         username: uname,
//         fullName,
//         roles: r,
//       } = res.data;

//       // Store in localStorage
//       localStorage.setItem("token", tkn);
//       localStorage.setItem("expiration", exp);
//       localStorage.setItem("username", uname);
//       localStorage.setItem("fullName", fullName || "");
//       localStorage.setItem("roles", JSON.stringify(r || []));

//       // Update React state
//       setToken(tkn);
//       setExpiration(exp ? new Date(exp) : null);
//       setUsername(uname || "");
//       setRoles(r || []);

//       // Fetch profile (optional)
//       try {
//         const profileRes = await api.get("/Auth/profile", {
//           headers: { Authorization: `Bearer ${tkn}` },
//         });
//         setUserProfile(profileRes.data);
//       } catch {
//         setUserProfile(null);
//       }

//       // ✅ refresh cart count immediately after login
//       await refreshCartCount();

//       return { success: true };
//     } catch (err) {
//       const msg =
//         err?.response?.data?.message ||
//         err?.response?.data?.Message ||
//         err?.message ||
//         "Login failed";
//       console.error("❌ Login error:", msg);
//       return { success: false, error: msg };
//     }
//   }, [refreshCartCount]);

//   // 🔸 Logout function
//   const logout = useCallback(() => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("expiration");
//     localStorage.removeItem("username");
//     localStorage.removeItem("fullName");
//     localStorage.removeItem("roles");

//     setToken(null);
//     setExpiration(null);
//     setUsername("");
//     setRoles([]);
//     setUserProfile(null);

//     clearCartCount(); // ✅ clear cart count on logout

//     // ✅ Redirect to home
//     window.location.href = "/";
//   }, [clearCartCount]);

//   // 🔸 Fetch profile manually
//   const getProfile = useCallback(async () => {
//     try {
//       const res = await api.get("/Auth/profile");
//       setUserProfile(res.data);
//       return { success: true, data: res.data };
//     } catch (err) {
//       return { success: false, error: err };
//     }
//   }, []);

//   const value = {
//     token,
//     username,
//     roles,
//     expiration,
//     userProfile,
//     isAuthenticated,
//     login,
//     logout,
//     getProfile,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// // Custom hook
// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used inside an AuthProvider");
//   return context;
// }

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import api from "../api/axiosInstance";
import { useCartContext } from "./CartContext"; // ✅ keep import

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // ✅ Wrap in try/catch so it won’t break if CartContext is not ready yet
  let cartContextSafe = {};
  try {
    cartContextSafe = useCartContext() || {};
  } catch {
    // CartProvider not yet available
  }

  const { refreshCartCount, clearCartCount } = cartContextSafe;

  // Load from localStorage (initial state)
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [username, setUsername] = useState(() => localStorage.getItem("username") || "");
  const [roles, setRoles] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("roles")) || [];
    } catch {
      return [];
    }
  });
  const [expiration, setExpiration] = useState(() => {
    const e = localStorage.getItem("expiration");
    return e ? new Date(e) : null;
  });
  const [userProfile, setUserProfile] = useState(null);

  const isAuthenticated =
    Boolean(token && expiration && new Date(expiration) > new Date());

  // Auto logout on token expiration
  useEffect(() => {
    let timer;
    if (token && expiration) {
      const ms = new Date(expiration).getTime() - Date.now();
      if (ms <= 0) {
        logout();
      } else {
        timer = setTimeout(logout, ms);
      }
    }
    return () => timer && clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, expiration]);

  // Login
  const login = useCallback(async (email, password) => {
    try {
      const res = await api.post("/Auth/login", {
        Email: email,
        Password: password,
      });

      const {
        token: tkn,
        expiration: exp,
        username: uname,
        fullName,
        roles: r,
      } = res.data;

      localStorage.setItem("token", tkn);
      localStorage.setItem("expiration", exp);
      localStorage.setItem("username", uname);
      localStorage.setItem("fullName", fullName || "");
      localStorage.setItem("roles", JSON.stringify(r || []));

      setToken(tkn);
      setExpiration(exp ? new Date(exp) : null);
      setUsername(uname || "");
      setRoles(r || []);

      try {
        const profileRes = await api.get("/Auth/profile", {
          headers: { Authorization: `Bearer ${tkn}` },
        });
        setUserProfile(profileRes.data);
      } catch {
        setUserProfile(null);
      }

      // ✅ Safely refresh cart count if available
      if (refreshCartCount) await refreshCartCount();

      return { success: true };
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.Message ||
        err?.message ||
        "Login failed";
      console.error("❌ Login error:", msg);
      return { success: false, error: msg };
    }
  }, [refreshCartCount]);

  // Logout
  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("expiration");
    localStorage.removeItem("username");
    localStorage.removeItem("fullName");
    localStorage.removeItem("roles");

    setToken(null);
    setExpiration(null);
    setUsername("");
    setRoles([]);
    setUserProfile(null);

    // ✅ Safely clear cart if available
    if (clearCartCount) clearCartCount();

    window.location.href = "/";
  }, [clearCartCount]);

  // Get profile manually
  const getProfile = useCallback(async () => {
    try {
      const res = await api.get("/Auth/profile");
      setUserProfile(res.data);
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, error: err };
    }
  }, []);

  const value = {
    token,
    username,
    roles,
    expiration,
    userProfile,
    isAuthenticated,
    login,
    logout,
    getProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside an AuthProvider");
  return context;
}
