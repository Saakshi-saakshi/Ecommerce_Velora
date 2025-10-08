// import { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import cartApi from "../../api/cartApi";
// import CartItem from "../../components/cart/CartItem";
// import { useCart } from "../../hooks/useCart";
// import emptyCartImg from "../../assets/Empty Cart.jpg"; // ✅ renamed file

// function CartPage() {
//   const [cartItems, setCartItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const { refreshCartCount, clearCartCount } = useCart();

//   useEffect(() => {
//     fetchCartItems();
//   }, []);

//   async function fetchCartItems() {
//     try {
//       const res = await cartApi.getCart();
//       const mapped = res.data.map((item) => ({
//         ...item,
//         quantity: item.quantity ?? 0,
//         availableStock: item.availableStock || 10,
//       }));
//       setCartItems(mapped);
//       await refreshCartCount();
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to load cart");
//     } finally {
//       setLoading(false);
//     }
//   }

//   const handleQuantityChange = async (cartItemId, newQty, productId) => {
//     if (newQty <= 0) {
//       await handleRemove(cartItemId);
//       return;
//     }
//     try {
//       // ✅ Corrected: Pass 3 args to match backend (cartItemId, productId, quantity)
//       await cartApi.updateCartItem(cartItemId, productId, newQty);
//       setCartItems((prev) =>
//         prev.map((i) =>
//           i.cartItemId === cartItemId ? { ...i, quantity: newQty } : i
//         )
//       );
//       await refreshCartCount();
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || "Failed to update cart quantity"
//       );
//     }
//   };

//   const handleRemove = async (cartItemId) => {
//     try {
//       await cartApi.removeItem(cartItemId);
//       setCartItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
//       await refreshCartCount();
//       toast.info("Item removed from cart");
//     } catch (err) {
//       toast.error("Failed to remove item");
//     }
//   };

//   const handleClearCart = async () => {
//     try {
//       await cartApi.clearCart();
//       setCartItems([]);
//       clearCartCount();
//       toast.info("Cart cleared successfully");
//     } catch (err) {
//       toast.error("Failed to clear cart");
//     }
//   };

//   const totalAmount = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   if (loading) return <p className="text-center mt-24">Loading cart...</p>;

//   return (
//     <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 flex flex-col lg:flex-row gap-10">
//       {cartItems.length === 0 ? (
//         <div className="flex flex-col justify-center items-center w-full min-h-[60vh] animate-float">
//           <img
//             src={emptyCartImg}
//             alt="Empty Cart"
//             className="w-80 h-80 object-contain opacity-90"
//           />
//           <p className="text-gray-500 mt-4 text-lg">Your cart is lonely 😔</p>
//           <button
//             onClick={() => (window.location.href = "/")}
//             className="mt-4 px-6 py-2 bg-[#ff823a] text-white rounded-lg hover:bg-orange-600 transition"
//           >
//             Shop Now →
//           </button>
//         </div>
//       ) : (
//         <>
//           {/* 🛒 Cart Items Section */}
//           <div className="flex-1 space-y-4">
//             {cartItems.map((item) => (
//               <CartItem
//                 key={item.cartItemId}
//                 item={item}
//                 onQuantityChange={handleQuantityChange}
//                 onRemove={handleRemove}
//               />
//             ))}
//           </div>

//           {/* 💰 Cart Summary Section */}
//           <div className="w-full lg:w-1/3 bg-white rounded-xl shadow-md p-6 h-fit sticky top-24">
//             <h2 className="text-2xl font-bold mb-4 text-gray-800">
//               Cart Summary
//             </h2>
//             <hr className="mb-4 border-gray-300" />
//             <div className="space-y-2 text-gray-700">
//               <p className="flex justify-between">
//                 <span>Total Items:</span>
//                 <span>{cartItems.length}</span>
//               </p>
//               <p className="flex justify-between text-lg font-semibold">
//                 <span>Total Price:</span>
//                 <span>₹{totalAmount.toLocaleString()}</span>
//               </p>
//             </div>

//             <div className="mt-6 flex flex-col gap-3">
//               <button
//                 onClick={handleClearCart}
//                 className="px-5 py-2 rounded-md bg-black text-white hover:bg-[#ff823a] transition"
//               >
//                 Clear Cart
//               </button>
//               <button className="px-5 py-2 rounded-md bg-[#ff823a] text-white hover:bg-orange-600 transition">
//                 Proceed to Checkout
//               </button>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default CartPage;

// import { useEffect, useState } from "react";
// import api from "../../api/axiosInstance";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../../context/CartContext"; // ✅ we'll add soon
// import emptyCartImg from "../../assets/Empty Cart.jpg";

// function CartPage() {
//   const navigate = useNavigate();
//   const { cartCount, setCartCount } = useCart();
//   const [cartItems, setCartItems] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // ✅ Fetch Cart Items on Load
//   useEffect(() => {
//     fetchCart();
//   }, []);

//   const fetchCart = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/Cart");
//       setCartItems(res.data || []);
//       setCartCount(res.data?.length || 0);
//     } catch (err) {
//       console.error("Error fetching cart:", err);
//       toast.error("Failed to load cart");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Increase Quantity
//   const increaseQty = async (item) => {
//     const newQty = item.quantity + 1;
//     try {
//       await api.put(`/Cart/update/${item.cartItemId}`, {
//         productId: item.productId,
//         quantity: newQty,
//       });
//       toast.success("Quantity updated");
//       fetchCart();
//     } catch (err) {
//       const msg =
//         err.response?.data?.message || "Error updating quantity (out of stock)";
//       toast.error(msg);
//     }
//   };

//   // ✅ Decrease Quantity
//   const decreaseQty = async (item) => {
//     if (item.quantity <= 1) {
//       handleRemove(item.cartItemId);
//       return;
//     }
//     const newQty = item.quantity - 1;
//     try {
//       await api.put(`/Cart/update/${item.cartItemId}`, {
//         productId: item.productId,
//         quantity: newQty,
//       });
//       fetchCart();
//     } catch (err) {
//       toast.error("Error updating quantity");
//     }
//   };

//   // ✅ Remove Item
//   const handleRemove = async (cartItemId) => {
//     try {
//       await api.delete(`/Cart/remove/${cartItemId}`);
//       toast.info("Item removed from cart 🗑️");
//       fetchCart();
//     } catch (err) {
//       toast.error("Error removing item");
//     }
//   };

//   // ✅ Calculate Total Price
//   const totalPrice = cartItems.reduce(
//     (sum, item) => sum + (item.price || 0) * item.quantity,
//     0
//   );

//   // ✅ Empty Cart Layout
//   if (!loading && cartItems.length === 0) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen pt-24">
//         <img
//           src={emptyCartImg}
//           alt="Empty Cart"
//           className="w-[380px] sm:w-[450px] mb-6 opacity-90"
//         />
//         <h2 className="text-gray-600 text-xl mb-2">Your cart is lonely 😔</h2>
//         <button
//           onClick={() => navigate("/")}
//           className="bg-[#ff823a] text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
//         >
//           Shop Now →
//         </button>
//       </div>
//     );
//   }

//   // ✅ Loading State
//   if (loading)
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <p className="text-gray-500">Loading your cart...</p>
//       </div>
//     );

//   // ✅ Main Cart Page
//   return (
//     <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-10">
//       <h1 className="text-3xl font-bold mb-8">Your Cart 🛒</h1>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* Left: Cart Items */}
//         <div className="lg:col-span-2 space-y-4">
//           {cartItems.map((item) => (
//             <div
//               key={item.cartItemId}
//               className="flex items-center justify-between bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
//             >
//               {/* Product Info */}
//               <div className="flex items-center gap-4">
//                 <img
//                   src={item.imageUrl || "/placeholder.png"}
//                   alt={item.productName}
//                   className="w-24 h-24 object-contain rounded-md border"
//                 />
//                 <div>
//                   <h3 className="font-semibold">{item.productName}</h3>
//                   <p className="text-[#ff823a] font-bold">₹{item.price}</p>
//                 </div>
//               </div>

//               {/* Quantity Controls */}
//               <div className="flex items-center gap-4">
//                 <div className="flex items-center border rounded-lg">
//                   <button
//                     onClick={() => decreaseQty(item)}
//                     className="px-3 py-1 text-lg font-bold hover:bg-gray-100"
//                   >
//                     -
//                   </button>
//                   <span className="px-4">{item.quantity}</span>
//                   <button
//                     onClick={() => increaseQty(item)}
//                     className="px-3 py-1 text-lg font-bold hover:bg-gray-100"
//                   >
//                     +
//                   </button>
//                 </div>
//                 <button
//                   onClick={() => handleRemove(item.cartItemId)}
//                   className="text-red-500 hover:text-red-700 text-sm"
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Right: Summary */}
//         <div className="bg-white p-6 rounded-lg shadow-md h-fit sticky top-28">
//           <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
//           <p className="text-gray-700 mb-2">
//             Items: <span className="font-medium">{cartItems.length}</span>
//           </p>
//           <p className="text-gray-700 mb-4">
//             Total:{" "}
//             <span className="font-bold text-[#ff823a]">₹{totalPrice}</span>
//           </p>
//           <button
//             onClick={() => navigate("/checkout")}
//             className="w-full py-3 bg-[#ff823a] text-white rounded-lg hover:bg-orange-600 transition"
//           >
//             Proceed to Checkout →
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CartPage;

// // src/pages/Cart/CartPage.jsx
// import { useEffect, useState } from "react";
// import api from "../../api/axiosInstance";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../../context/CartContext";
// import emptyCartImg from "../../assets/Empty Cart.jpg";

// function CartPage() {
//   const navigate = useNavigate();
//   const { cartCount, setCartCount } = useCart();
//   const [cartItems, setCartItems] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   const fetchCart = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/Cart");
//       setCartItems(res.data || []);
//       setCartCount(res.data?.length || 0);
//     } catch (err) {
//       console.error("Error fetching cart:", err);
//       toast.error("Failed to load cart");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const increaseQty = async (item) => {
//     const newQty = item.quantity + 1;
//     try {
//       await api.put(`/Cart/update/${item.cartItemId}`, {
//         productId: item.productId,
//         quantity: newQty,
//       });
//       toast.success("Quantity updated");
//       fetchCart();
//     } catch (err) {
//       const msg =
//         err.response?.data?.message || "Error updating quantity (out of stock)";
//       toast.error(msg);
//     }
//   };

//   const decreaseQty = async (item) => {
//     if (item.quantity <= 1) {
//       handleRemove(item.cartItemId);
//       return;
//     }
//     const newQty = item.quantity - 1;
//     try {
//       await api.put(`/Cart/update/${item.cartItemId}`, {
//         productId: item.productId,
//         quantity: newQty,
//       });
//       fetchCart();
//     } catch (err) {
//       toast.error("Error updating quantity");
//     }
//   };

//   const handleRemove = async (cartItemId) => {
//     try {
//       await api.delete(`/Cart/remove/${cartItemId}`);
//       toast.info("Item removed from cart 🗑️");
//       fetchCart();
//     } catch (err) {
//       toast.error("Error removing item");
//     }
//   };

//   const totalPrice = cartItems.reduce(
//     (sum, item) => sum + (item.price || 0) * item.quantity,
//     0
//   );

//   if (!loading && cartItems.length === 0) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen pt-24">
//         <img
//           src={emptyCartImg}
//           alt="Empty Cart"
//           className="w-[420px] sm:w-[480px] mb-6 animate-bounce-slow opacity-90"
//         />
//         <h2 className="text-gray-600 text-xl mb-2">Your cart is lonely 😔</h2>
//         <button
//           onClick={() => navigate("/")}
//           className="bg-[#ff823a] text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
//         >
//           Shop Now →
//         </button>
//       </div>
//     );
//   }

//   if (loading)
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <p className="text-gray-500">Loading your cart...</p>
//       </div>
//     );

//   return (
//     <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-28 pb-10">
//       <h1 className="text-3xl font-bold mb-10">Your Cart 🛒</h1>

//       <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">
//         {/* LEFT: CART ITEMS */}
//         <div className="space-y-6">
//           {cartItems.map((item) => (
//             <div
//               key={item.cartItemId}
//               className="flex justify-between items-center bg-white shadow-lg rounded-2xl p-5 transition hover:shadow-xl border border-gray-100"
//             >
//               {/* LEFT: IMAGE + DETAILS */}
//               <div className="flex items-center gap-6 flex-1">
//                 <img
//                   src={item.imageUrl || "/placeholder.png"}
//                   alt={item.productName}
//                   className="w-28 h-28 object-contain rounded-xl bg-gray-50 p-2 border"
//                 />
//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-800">
//                     {item.productName}
//                   </h3>
//                   <p className="text-[#ff823a] font-bold text-lg mt-1">
//                     ₹{item.price}
//                   </p>
//                 </div>
//               </div>

//               {/* RIGHT: CONTROLS */}
//               <div className="flex items-center gap-6">
//                 <div className="flex items-center border rounded-lg">
//                   <button
//                     onClick={() => decreaseQty(item)}
//                     className="px-3 py-1 text-lg font-bold hover:bg-gray-100"
//                   >
//                     -
//                   </button>
//                   <span className="px-4">{item.quantity}</span>
//                   <button
//                     onClick={() => increaseQty(item)}
//                     className="px-3 py-1 text-lg font-bold hover:bg-gray-100"
//                   >
//                     +
//                   </button>
//                 </div>

//                 <p className="font-semibold text-gray-700 w-20 text-right">
//                   ₹{(item.price * item.quantity).toLocaleString()}
//                 </p>

//                 <button
//                   onClick={() => handleRemove(item.cartItemId)}
//                   className="text-red-500 hover:text-red-700 text-sm font-medium"
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* RIGHT: SUMMARY
//         <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-28 h-fit border border-gray-100">
//           <h2 className="text-2xl font-semibold mb-4">Cart Summary</h2>
//           <hr className="border-gray-200 mb-4" />

//           <div className="space-y-2 mb-4">
//             <p className="text-gray-700 flex justify-between">
//               <span>Total Items:</span>
//               <span className="font-medium">{cartItems.length}</span>
//             </p>
//             <p className="text-gray-700 flex justify-between">
//               <span>Total Price:</span>
//               <span className="font-bold text-[#ff823a]">
//                 ₹{totalPrice.toLocaleString()}
//               </span>
//             </p>
//           </div>

//           <button
//             onClick={() => navigate("/checkout")}
//             className="w-full py-3 rounded-lg bg-[#ff823a] text-white hover:bg-orange-600 transition font-semibold mb-3"
//           >
//             Proceed to Checkout →
//           </button>

//           <button
//             onClick={() => {
//               api.delete("/Cart/clear");
//               toast.info("Cart cleared successfully");
//               fetchCart();
//             }}
//             className="w-full py-2 text-gray-500 text-sm hover:text-black transition"
//           >
//             Clear Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   ); */}
//   {/* RIGHT: SUMMARY */}
// <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-28 h-fit border border-gray-100">
//   <h2 className="text-2xl font-semibold mb-4">Cart Summary</h2>
//   <hr className="border-gray-200 mb-4" />

//   {/* ✅ Text styling from 1st code */}
//   <div className="mb-4">
//     <div className="flex justify-between text-gray-700 mb-2">
//       <span>Total Items:</span>
//       <span>{cartItems.length}</span>
//     </div>
//     <div className="flex justify-between text-gray-700 mb-4">
//       <span>Total Price:</span>
//       <span className="font-semibold">
//         ₹{totalPrice.toLocaleString()}
//       </span>
//     </div>
//   </div>

// {/* ✅ Buttons styled consistently */}
// <button
//   onClick={() => navigate("/checkout")}
//   className="w-full py-2 rounded-md bg-[#ff823a] text-white hover:bg-orange-600 transition mb-3"
// >
//   Proceed to Checkout →
// </button>

// <button
//   onClick={async () => {
//     try {
//       await api.delete("/Cart/clear");
//       toast.info("Cart cleared successfully");
//       fetchCart();
//     } catch (err) {
//       toast.error("Failed to clear cart");
//     }
//   }}
//   className="w-full py-2 rounded-md bg-black text-white hover:bg-[#ff823a] transition"
// >
//   Clear Cart
// </button>

// </div>
// </div>
//       </div>
// );
// }

// export default CartPage;

//final 
// import { useEffect, useState } from "react";
// import api from "../../api/axiosInstance";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../../context/CartContext";
// import emptyCartImg from "../../assets/Empty Cart.jpg";

// function CartPage() {
//   const navigate = useNavigate();
//   const { cartCount, setCartCount, refreshCartCount } = useCart();
//   const [cartItems, setCartItems] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   const fetchCart = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/Cart");
//       setCartItems(res.data || []);
//       setCartCount(res.data?.length || 0);
//     } catch (err) {
//       console.error("Error fetching cart:", err);
//       toast.error("Failed to load cart");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const increaseQty = async (item) => {
//     const newQty = item.quantity + 1;
//     try {
//       await api.put(`/Cart/update/${item.cartItemId}`, {
//         productId: item.productId,
//         quantity: newQty,
//       });
//       toast.success("Quantity updated");
//       fetchCart();
//     } catch (err) {
//       const msg =
//         err.response?.data?.message || "Error updating quantity (out of stock)";
//       toast.error(msg);
//     }
//   };

//   const decreaseQty = async (item) => {
//     if (item.quantity <= 1) {
//       handleRemove(item.cartItemId);
//       return;
//     }
//     const newQty = item.quantity - 1;
//     try {
//       await api.put(`/Cart/update/${item.cartItemId}`, {
//         productId: item.productId,
//         quantity: newQty,
//       });
//       fetchCart();
//     } catch (err) {
//       toast.error("Error updating quantity");
//     }
//   };

//   const handleRemove = async (cartItemId) => {
//     try {
//       await api.delete(`/Cart/remove/${cartItemId}`);
//       toast.info("Item removed from cart 🗑️");
//       fetchCart();
//     } catch (err) {
//       toast.error("Error removing item");
//     }
//   };

//   const handleProceedCheckout = async () => {
//     await refreshCartCount(); // ✅ Ensures checkout loads proper data
//     navigate("/checkout");
//   };

//   const totalPrice = cartItems.reduce(
//     (sum, item) => sum + (item.price || 0) * item.quantity,
//     0
//   );

//   if (!loading && cartItems.length === 0) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen pt-24">
//         <img
//           src={emptyCartImg}
//           alt="Empty Cart"
//           className="w-[420px] sm:w-[480px] mb-6 animate-bounce-slow opacity-90"
//         />
//         <h2 className="text-gray-600 text-xl mb-2">Your cart is lonely 😔</h2>
//         <button
//           onClick={() => navigate("/")}
//           className="bg-[#ff823a] text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
//         >
//           Shop Now →
//         </button>
//       </div>
//     );
//   }

//   if (loading)
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <p className="text-gray-500">Loading your cart...</p>
//       </div>
//     );

//   return (
//     <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-28 pb-10">
//       <h1 className="text-3xl font-bold mb-10">Your Cart 🛒</h1>

//       <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">
//         {/* LEFT */}
//         <div className="space-y-6">
//           {cartItems.map((item) => (
//             <div
//               key={item.cartItemId}
//               className="flex justify-between items-center bg-white shadow-lg rounded-2xl p-5 transition hover:shadow-xl border border-gray-100"
//             >
//               <div className="flex items-center gap-6 flex-1">
//                 <img
//                   src={item.imageUrl || "/placeholder.png"}
//                   alt={item.productName}
//                   className="w-28 h-28 object-contain rounded-xl bg-gray-50 p-2 border"
//                 />
//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-800">
//                     {item.productName}
//                   </h3>
//                   <p className="text-[#ff823a] font-bold text-lg mt-1">
//                     ₹{item.price}
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-6">
//                 <div className="flex items-center border rounded-lg">
//                   <button
//                     onClick={() => decreaseQty(item)}
//                     className="px-3 py-1 text-lg font-bold hover:bg-gray-100"
//                   >
//                     -
//                   </button>
//                   <span className="px-4">{item.quantity}</span>
//                   <button
//                     onClick={() => increaseQty(item)}
//                     className="px-3 py-1 text-lg font-bold hover:bg-gray-100"
//                   >
//                     +
//                   </button>
//                 </div>

//                 <p className="font-semibold text-gray-700 w-20 text-right">
//                   ₹{(item.price * item.quantity).toLocaleString()}
//                 </p>

//                 <button
//                   onClick={() => handleRemove(item.cartItemId)}
//                   className="text-red-500 hover:text-red-700 text-sm font-medium"
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* RIGHT */}
//         <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-28 h-fit border border-gray-100">
//           <h2 className="text-2xl font-semibold mb-4">Cart Summary</h2>
//           <hr className="border-gray-200 mb-4" />

//           <div className="mb-4">
//             <div className="flex justify-between text-gray-700 mb-2">
//               <span>Total Items:</span>
//               <span>{cartItems.length}</span>
//             </div>
//             <div className="flex justify-between text-gray-700 mb-4">
//               <span>Total Price:</span>
//               <span className="font-semibold">
//                 ₹{totalPrice.toLocaleString()}
//               </span>
//             </div>
//           </div>

//           <button
//             onClick={handleProceedCheckout}
//             className="w-full py-2 rounded-md bg-[#ff823a] text-white hover:bg-orange-600 transition mb-3"
//           >
//             Proceed to Checkout →
//           </button>

//           <button
//             onClick={async () => {
//               try {
//                 await api.delete("/Cart/clear");
//                 toast.info("Cart cleared successfully");
//                 fetchCart();
//               } catch (err) {
//                 toast.error("Failed to clear cart");
//               }
//             }}
//             className="w-full py-2 rounded-md bg-black text-white hover:bg-[#ff823a] transition"
//           >
//             Clear Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CartPage;
// final 2
import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import emptyCartImg from "../../assets/Empty Cart.jpg";

function CartPage() {
  const navigate = useNavigate();
  const { cartCount, setCartCount, refreshCartCount } = useCart();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await api.get("/Cart");
      setCartItems(res.data || []);
      setCartCount(res.data?.length || 0);
      window.dispatchEvent(new Event("cartUpdated")); // ✅ keeps Header in sync
    } catch (err) {
      console.error("Error fetching cart:", err);
      toast.error("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  const increaseQty = async (item) => {
    const newQty = item.quantity + 1;
    try {
      await api.put(`/Cart/update/${item.cartItemId}`, {
        productId: item.productId,
        quantity: newQty,
      });
      toast.success("Quantity updated");
      await fetchCart();
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      const msg =
        err.response?.data?.message || "Error updating quantity (out of stock)";
      toast.error(msg);
    }
  };

  const decreaseQty = async (item) => {
    if (item.quantity <= 1) {
      handleRemove(item.cartItemId);
      return;
    }
    const newQty = item.quantity - 1;
    try {
      await api.put(`/Cart/update/${item.cartItemId}`, {
        productId: item.productId,
        quantity: newQty,
      });
      await fetchCart();
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      toast.error("Error updating quantity");
    }
  };

  const handleRemove = async (cartItemId) => {
    try {
      await api.delete(`/Cart/remove/${cartItemId}`);
      toast.info("Item removed from cart 🗑️");
      await fetchCart();
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      toast.error("Error removing item");
    }
  };

  const handleProceedCheckout = async () => {
    await refreshCartCount(); // ✅ Ensures checkout loads proper data
    window.dispatchEvent(new Event("cartUpdated"));
    navigate("/checkout");
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * item.quantity,
    0
  );

  if (!loading && cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pt-24">
        <img
          src={emptyCartImg}
          alt="Empty Cart"
          className="w-[420px] sm:w-[480px] mb-6 animate-bounce-slow opacity-90"
        />
        <h2 className="text-gray-600 text-xl mb-2">Your cart is lonely 😔</h2>
        <button
          onClick={() => navigate("/")}
          className="bg-[#ff823a] text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
        >
          Shop Now →
        </button>
      </div>
    );
  }

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500">Loading your cart...</p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-28 pb-10">
      <h1 className="text-3xl font-bold mb-10">Your Cart 🛒</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">
        {/* LEFT SIDE */}
        <div className="space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.cartItemId}
              className="flex justify-between items-center bg-white shadow-lg rounded-2xl p-5 transition hover:shadow-xl border border-gray-100"
            >
              <div className="flex items-center gap-6 flex-1">
                <img
                  src={item.imageUrl || "/placeholder.png"}
                  alt={item.productName}
                  className="w-28 h-28 object-contain rounded-xl bg-gray-50 p-2 border"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.productName}
                  </h3>
                  <p className="text-[#ff823a] font-bold text-lg mt-1">
                    ₹{item.price}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => decreaseQty(item)}
                    className="px-3 py-1 text-lg font-bold hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-4">{item.quantity}</span>
                  <button
                    onClick={() => increaseQty(item)}
                    className="px-3 py-1 text-lg font-bold hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>

                <p className="font-semibold text-gray-700 w-20 text-right">
                  ₹{(item.price * item.quantity).toLocaleString()}
                </p>

                <button
                  onClick={() => handleRemove(item.cartItemId)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE SUMMARY */}
        <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-28 h-fit border border-gray-100">
          <h2 className="text-2xl font-semibold mb-4">Cart Summary</h2>
          <hr className="border-gray-200 mb-4" />

          <div className="mb-4">
            <div className="flex justify-between text-gray-700 mb-2">
              <span>Total Items:</span>
              <span>{cartItems.length}</span>
            </div>
            <div className="flex justify-between text-gray-700 mb-4">
              <span>Total Price:</span>
              <span className="font-semibold">
                ₹{totalPrice.toLocaleString()}
              </span>
            </div>
          </div>

          <button
            onClick={handleProceedCheckout}
            className="w-full py-2 rounded-md bg-[#ff823a] text-white hover:bg-orange-600 transition mb-3"
          >
            Proceed to Checkout →
          </button>

          <button
            onClick={async () => {
              try {
                await api.delete("/Cart/clear");
                toast.info("Cart cleared successfully");
                await fetchCart();
                window.dispatchEvent(new Event("cartUpdated"));
              } catch (err) {
                toast.error("Failed to clear cart");
              }
            }}
            className="w-full py-2 rounded-md bg-black text-white hover:bg-[#ff823a] transition"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
