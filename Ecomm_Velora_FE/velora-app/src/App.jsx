// // import "./App.css";
// // import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
// // import { AuthProvider } from "./context/AuthContext";

// // // Common Headers
// // import Header from "./components/common/Header";
// // import SellerHeader from "./components/seller/SellerHeader";

// // // Pages
// // import Home from "./pages/Home";
// // import Login from "./pages/Auth/Login";
// // import About from "./pages/About"; // add this at the top with other imports
// // import Register from "./pages/Auth/Register";
// // import ForgotPassword from "./pages/Auth/ForgotPassword";
// // import ResetPassword from "./pages/Auth/ResetPassword";
// // import ProductList from "./pages/Product/ProductList";
// // import ProductDetail from "./pages/Product/ProductDetail";
// // import CartPage from "./pages/Cart/CartPage";
// // import CheckoutPage from "./pages/Checkout/CheckoutPage";
// // import OrdersList from "./pages/Orders/OrdersList";
// // import PaymentPage from "./pages/Payment/PaymentPage";

// // // Seller Pages
// // import Dashboard from "./pages/Seller/Dashboard";
// // import ProductForm from "./pages/Seller/ProductForm";
// // import MyProducts from "./pages/Seller/MyProducts";
// // import Orders from "./pages/Seller/Orders";
// // import Payments from "./pages/Seller/Payments";
// // import Reviews from "./pages/Seller/Reviews";

// // // Admin Pages
// // import AdminDashboard from "./pages/Admin/AdminDashboard";
// // import CategoryManagement from "./pages/Admin/CategoryManagement";
// // import OrderManagement from "./pages/Admin/OrderManagement";
// // import PaymentManagement from "./pages/Admin/PaymentManagement";
// // import UserManagement from "./pages/Admin/UserManagement";

// // // Layouts
// // import AdminLayout from "./layouts/AdminLayout";

// // // Common Pages
// // import NotFound from "./pages/NotFound";
// // import Profile from "./pages/Profile/Profile";

// // // ProtectedRoute
// // import ProtectedRoute from "./components/common/ProtectedRoute";

// // // Helper component to switch header dynamically
// // function LayoutWrapper({ children }) {
// //   const location = useLocation();
// //   const isSellerRoute = location.pathname.startsWith("/seller");
// //   const isAdminRoute = location.pathname.startsWith("/admin");

// //   //  Admin pages won't have any header
// //   if (isAdminRoute) return children;

// //   return (
// //     <>
// //       {isSellerRoute ? <SellerHeader /> : <Header />}
// //       {children}
// //     </>
// //   );
// // }

// // function App() {
// //   return (
// //     <AuthProvider>
// //       <Router>
// //         <LayoutWrapper>
// //           <Routes>
// //             {/* ---------- Public Routes ---------- */}
// //             <Route path="/" element={<Home />} />
// //             <Route path="/login" element={<Login />} />
// //             <Route path="/register" element={<Register />} />
// //             <Route path="/forgot-password" element={<ForgotPassword />} />
// //             <Route path="/reset-password" element={<ResetPassword />} />
// //             <Route path="/about" element={<About />} /> 

// //             {/* ---------- Profile (Protected) ---------- */}
// //             <Route
// //               path="/profile"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Admin", "Seller", "Customer"]}>
// //                   <Profile />
// //                 </ProtectedRoute>
// //               }
// //             />

// //             {/* ---------- Products ---------- */}
// //             <Route path="/products" element={<ProductList />} />
// //             <Route path="/products/:id" element={<ProductDetail />} />

// //             {/* ---------- Customer Flow ---------- */}
// //             <Route
// //               path="/cart"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Customer"]}>
// //                   <CartPage />
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/checkout"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Customer"]}>
// //                   <CheckoutPage />
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/orders"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Customer"]}>
// //                   <OrdersList />
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/payment"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Customer"]}>
// //                   <PaymentPage />
// //                 </ProtectedRoute>
// //               }
// //             />

// //             {/* ---------- Seller Flow ---------- */}
// //             <Route
// //               path="/seller"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Seller"]}>
// //                   <Dashboard />
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/seller/my-products"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Seller"]}>
// //                   <MyProducts />
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/seller/product-form"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Seller"]}>
// //                   <ProductForm />
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/seller/product/:id"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Seller"]}>
// //                   <ProductForm />
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/seller/orders"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Seller"]}>
// //                   <Orders />
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/seller/payments"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Seller"]}>
// //                   <Payments />
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/seller/reviews"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Seller"]}>
// //                   <Reviews />
// //                 </ProtectedRoute>
// //               }
// //             />

// //             {/* ---------- Admin Flow (wrapped in AdminLayout) ---------- */}
// //             <Route
// //   path="/admin/dashboard"
// //   element={
// //     <ProtectedRoute rolesAllowed={["Admin"]}>
// //       <AdminLayout>
// //         <AdminDashboard />
// //       </AdminLayout>
// //     </ProtectedRoute>
// //   }
// // />

// //             <Route
// //               path="/admin/categories"
// //               element={
// //                 <ProtectedRoute rolesAllowed={["Admin"]}>
// //                   <AdminLayout>
// //                     <CategoryManagement />
// //                   </AdminLayout>
// //                 </ProtectedRoute>
// //               }
// //             /> 
// //             <Route
// //   path="/admin/orders"
// //   element={
// //     <ProtectedRoute rolesAllowed={["Admin"]}>
// //       <AdminLayout>
// //         <OrderManagement />
// //       </AdminLayout>
// //     </ProtectedRoute>
// //   }
// // />      <Route
// //   path="/admin/payments"
// //   element={
// //     <ProtectedRoute rolesAllowed={["Admin"]}>
// //       <AdminLayout>
// //         <PaymentManagement />
// //       </AdminLayout>
// //     </ProtectedRoute>
// //   }
// // />           <Route
// //   path="/admin/users"
// //   element={
// //     <ProtectedRoute rolesAllowed={["Admin"]}>
// //       <AdminLayout>
// //         <UserManagement />
// //       </AdminLayout>
// //     </ProtectedRoute>
// //   }
// // />
// // <Route
// //   path="/admin"
// //   element={<Navigate to="/admin/dashboard" replace />}
// // />


// //             {/* ---------- Catch-All ---------- */}
// //             <Route path="*" element={<NotFound />} />
// //           </Routes>
// //         </LayoutWrapper>
// //       </Router>
// //     </AuthProvider>
// //   );
// // }

// // export default App;

// import "./App.css";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { AuthProvider } from "./context/AuthContext";

// // Layouts
// import AdminLayout from "./layouts/AdminLayout";
// import CustomerLayout from "./layouts/CustomerLayout"; // ✅ newly added layout

// // Common Headers
// import SellerHeader from "./components/seller/SellerHeader";

// // Pages
// import Home from "./pages/Home";
// import Login from "./pages/Auth/Login";
// import About from "./pages/About";
// import Register from "./pages/Auth/Register";
// import ForgotPassword from "./pages/Auth/ForgotPassword";
// import ResetPassword from "./pages/Auth/ResetPassword";
// import ProductList from "./pages/Product/ProductList";
// import ProductDetail from "./pages/Product/ProductDetail";
// import CartPage from "./pages/Cart/CartPage";
// import CheckoutPage from "./pages/Checkout/CheckoutPage";
// import OrdersList from "./pages/Orders/OrdersList";
// import PaymentPage from "./pages/Payment/PaymentPage";

// // Seller Pages
// import Dashboard from "./pages/Seller/Dashboard";
// import ProductForm from "./pages/Seller/ProductForm";
// import MyProducts from "./pages/Seller/MyProducts";
// import Orders from "./pages/Seller/Orders";
// import Payments from "./pages/Seller/Payments";
// import Reviews from "./pages/Seller/Reviews";

// // Admin Pages
// import AdminDashboard from "./pages/Admin/AdminDashboard";
// import CategoryManagement from "./pages/Admin/CategoryManagement";
// import OrderManagement from "./pages/Admin/OrderManagement";
// import PaymentManagement from "./pages/Admin/PaymentManagement";
// import UserManagement from "./pages/Admin/UserManagement";

// // Common Pages
// import NotFound from "./pages/NotFound";
// import Profile from "./pages/Profile/Profile";

// // ProtectedRoute
// import ProtectedRoute from "./components/common/ProtectedRoute";

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <Routes>
//           {/* ---------------- CUSTOMER AREA ---------------- */}
//           {/* ✅ Header persists via CustomerLayout */}
//           <Route element={<CustomerLayout />}>
//             {/* Public pages */}
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/forgot-password" element={<ForgotPassword />} />
//             <Route path="/reset-password" element={<ResetPassword />} />

//             {/* Products */}
//             <Route path="/products" element={<ProductList />} />
//             <Route path="/products/:id" element={<ProductDetail />} />

//             {/* Profile (Protected) */}
//             <Route
//               path="/profile"
//               element={
//                 <ProtectedRoute rolesAllowed={["Admin", "Seller", "Customer"]}>
//                   <Profile />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Customer flow */}
//             <Route
//               path="/cart"
//               element={
//                 <ProtectedRoute rolesAllowed={["Customer"]}>
//                   <CartPage />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/checkout"
//               element={
//                 <ProtectedRoute rolesAllowed={["Customer"]}>
//                   <CheckoutPage />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/orders"
//               element={
//                 <ProtectedRoute rolesAllowed={["Customer"]}>
//                   <OrdersList />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/payment"
//               element={
//                 <ProtectedRoute rolesAllowed={["Customer"]}>
//                   <PaymentPage />
//                 </ProtectedRoute>
//               }
//             />
//           </Route>

//           {/* ---------------- SELLER AREA ---------------- */}
//           {/* Using SellerHeader directly (unchanged) */}
//           <Route
//             path="/seller"
//             element={
//               <ProtectedRoute rolesAllowed={["Seller"]}>
//                 <>
//                   <SellerHeader />
//                   <Dashboard />
//                 </>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/seller/my-products"
//             element={
//               <ProtectedRoute rolesAllowed={["Seller"]}>
//                 <>
//                   <SellerHeader />
//                   <MyProducts />
//                 </>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/seller/product-form"
//             element={
//               <ProtectedRoute rolesAllowed={["Seller"]}>
//                 <>
//                   <SellerHeader />
//                   <ProductForm />
//                 </>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/seller/product/:id"
//             element={
//               <ProtectedRoute rolesAllowed={["Seller"]}>
//                 <>
//                   <SellerHeader />
//                   <ProductForm />
//                 </>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/seller/orders"
//             element={
//               <ProtectedRoute rolesAllowed={["Seller"]}>
//                 <>
//                   <SellerHeader />
//                   <Orders />
//                 </>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/seller/payments"
//             element={
//               <ProtectedRoute rolesAllowed={["Seller"]}>
//                 <>
//                   <SellerHeader />
//                   <Payments />
//                 </>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/seller/reviews"
//             element={
//               <ProtectedRoute rolesAllowed={["Seller"]}>
//                 <>
//                   <SellerHeader />
//                   <Reviews />
//                 </>
//               </ProtectedRoute>
//             }
//           />

//           {/* ---------------- ADMIN AREA ---------------- */}
//           <Route
//             path="/admin/dashboard"
//             element={
//               <ProtectedRoute rolesAllowed={["Admin"]}>
//                 <AdminLayout>
//                   <AdminDashboard />
//                 </AdminLayout>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/categories"
//             element={
//               <ProtectedRoute rolesAllowed={["Admin"]}>
//                 <AdminLayout>
//                   <CategoryManagement />
//                 </AdminLayout>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/orders"
//             element={
//               <ProtectedRoute rolesAllowed={["Admin"]}>
//                 <AdminLayout>
//                   <OrderManagement />
//                 </AdminLayout>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/payments"
//             element={
//               <ProtectedRoute rolesAllowed={["Admin"]}>
//                 <AdminLayout>
//                   <PaymentManagement />
//                 </AdminLayout>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <ProtectedRoute rolesAllowed={["Admin"]}>
//                 <AdminLayout>
//                   <UserManagement />
//                 </AdminLayout>
//               </ProtectedRoute>
//             }
//           />
//           <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

//           {/* ---------------- CATCH-ALL ---------------- */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;

import "./App.css";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// Common Headers
import Header from "./components/common/Header";
import SellerHeader from "./components/seller/SellerHeader";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Auth/Login";
import About from "./pages/About"; // add this at the top with other imports
import Register from "./pages/Auth/Register";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";
import ProductList from "./pages/Product/ProductList";
import ProductDetail from "./pages/Product/ProductDetail";
import CartPage from "./pages/Cart/CartPage";
import CheckoutPage from "./pages/Checkout/CheckoutPage";
import OrdersList from "./pages/Orders/OrdersList";
import PaymentPage from "./pages/Payment/PaymentPage";

// Seller Pages
import Dashboard from "./pages/Seller/Dashboard";
import ProductForm from "./pages/Seller/ProductForm";
import MyProducts from "./pages/Seller/MyProducts";
import Orders from "./pages/Seller/Orders";
import Payments from "./pages/Seller/Payments";
import Reviews from "./pages/Seller/Reviews";

// Admin Pages
import AdminDashboard from "./pages/Admin/AdminDashboard";
import CategoryManagement from "./pages/Admin/CategoryManagement";
import OrderManagement from "./pages/Admin/OrderManagement";
import PaymentManagement from "./pages/Admin/PaymentManagement";
import UserManagement from "./pages/Admin/UserManagement";

// Layouts
import AdminLayout from "./layouts/AdminLayout";

// Common Pages
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile/Profile";

// ProtectedRoute
import ProtectedRoute from "./components/common/ProtectedRoute";

// Helper component to switch header dynamically
function LayoutWrapper({ children }) {
  const location = useLocation();
  const isSellerRoute = location.pathname.startsWith("/seller");
  const isAdminRoute = location.pathname.startsWith("/admin");

  //  Admin pages won't have any header
  if (isAdminRoute) return children;

  return (
    <>
      {isSellerRoute ? <SellerHeader /> : <Header />}
      {children}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <LayoutWrapper>
          <Routes>
            {/* ---------- Public Routes ---------- */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/about" element={<About />} /> 

            {/* ---------- Profile (Protected) ---------- */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute rolesAllowed={["Admin", "Seller", "Customer"]}>
                  <Profile />
                </ProtectedRoute>
              }
            />

            {/* ---------- Products ---------- */}
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetail />} />

            {/* ---------- Customer Flow ---------- */}
            <Route
              path="/cart"
              element={
                <ProtectedRoute rolesAllowed={["Customer"]}>
                  <CartPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute rolesAllowed={["Customer"]}>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute rolesAllowed={["Customer"]}>
                  <OrdersList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/payment"
              element={
                <ProtectedRoute rolesAllowed={["Customer"]}>
                  <PaymentPage />
                </ProtectedRoute>
              }
            />

            {/* ---------- Seller Flow ---------- */}
            <Route
              path="/seller"
              element={
                <ProtectedRoute rolesAllowed={["Seller"]}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/seller/my-products"
              element={
                <ProtectedRoute rolesAllowed={["Seller"]}>
                  <MyProducts />
                </ProtectedRoute>
              }
            />
            <Route
              path="/seller/product-form"
              element={
                <ProtectedRoute rolesAllowed={["Seller"]}>
                  <ProductForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/seller/product/:id"
              element={
                <ProtectedRoute rolesAllowed={["Seller"]}>
                  <ProductForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/seller/orders"
              element={
                <ProtectedRoute rolesAllowed={["Seller"]}>
                  <Orders />
                </ProtectedRoute>
              }
            />
            <Route
              path="/seller/payments"
              element={
                <ProtectedRoute rolesAllowed={["Seller"]}>
                  <Payments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/seller/reviews"
              element={
                <ProtectedRoute rolesAllowed={["Seller"]}>
                  <Reviews />
                </ProtectedRoute>
              }
            />

            {/* ---------- Admin Flow (wrapped in AdminLayout) ---------- */}
            <Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute rolesAllowed={["Admin"]}>
      <AdminLayout>
        <AdminDashboard />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

            <Route
              path="/admin/categories"
              element={
                <ProtectedRoute rolesAllowed={["Admin"]}>
                  <AdminLayout>
                    <CategoryManagement />
                  </AdminLayout>
                </ProtectedRoute>
              }
            /> 
            <Route
  path="/admin/orders"
  element={
    <ProtectedRoute rolesAllowed={["Admin"]}>
      <AdminLayout>
        <OrderManagement />
      </AdminLayout>
    </ProtectedRoute>
  }
/>      <Route
  path="/admin/payments"
  element={
    <ProtectedRoute rolesAllowed={["Admin"]}>
      <AdminLayout>
        <PaymentManagement />
      </AdminLayout>
    </ProtectedRoute>
  }
/>           <Route
  path="/admin/users"
  element={
    <ProtectedRoute rolesAllowed={["Admin"]}>
      <AdminLayout>
        <UserManagement />
      </AdminLayout>
    </ProtectedRoute>
  }
/>
<Route
  path="/admin"
  element={<Navigate to="/admin/dashboard" replace />}
/>


            {/* ---------- Catch-All ---------- */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </LayoutWrapper>
      </Router>
    </AuthProvider>
  );
}

export default App;   
 