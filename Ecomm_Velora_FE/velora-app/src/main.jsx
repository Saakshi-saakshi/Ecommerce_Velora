// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App.jsx";

// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// import { AuthProvider } from "./context/AuthContext";
// import { CartProvider } from "./context/CartContext"; // ✅ import CartProvider

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <AuthProvider>
//       <CartProvider>
//         {/* ✅ Wrap App inside CartProvider so all components get cart context */}
//         <App />
//         <ToastContainer position="top-right" autoClose={3000} />
//       </CartProvider>
//     </AuthProvider>
//   </StrictMode>
// );
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* ✅ AuthProvider must come first (Cart uses useAuth) */}
    <AuthProvider>
      <CartProvider>
        <App />
        <ToastContainer position="top-right" autoClose={3000} />
      </CartProvider>
    </AuthProvider>
  </StrictMode>
);

