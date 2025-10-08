// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import api from "../../api/axiosInstance";
// import { useCart } from "../../context/CartContext";

// function CheckoutPage() {
//   const navigate = useNavigate();
//   const { cartItems, fetchCart, clearCartCount } = useCart();

//   const [shippingAddress, setShippingAddress] = useState("");
//   const [paymentMethod, setPaymentMethod] = useState("Card");
//   const [loading, setLoading] = useState(false);

//   // ✅ Fetch latest cart on load
//   useEffect(() => {
//     fetchCart();
//   }, []);

//   const handlePlaceOrder = async () => {
//     if (!shippingAddress.trim()) {
//       toast.warning("Please enter your shipping address");
//       return;
//     }

//     try {
//       setLoading(true);
//       const res = await api.post("/Order/place", {
//         shippingAddress,
//         paymentMethod,
//       });

//       toast.success("🎉 Order placed successfully!");
//       clearCartCount();
//       navigate("/orders");
//     } catch (err) {
//       console.error("Order failed:", err);
//       const msg =
//         err.response?.data?.message || "Failed to place order. Try again.";
//       toast.error(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const totalAmount = cartItems.reduce(
//     (sum, item) => sum + (item.price || 0) * item.quantity,
//     0
//   );

//   if (!cartItems.length)
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center text-center pt-24">
//         <h2 className="text-2xl font-semibold mb-2">Your cart is empty 🛒</h2>
//         <p className="text-gray-500 mb-4">Please add items before checkout.</p>
//         <button
//           onClick={() => navigate("/products")}
//           className="bg-[#ff823a] text-white px-5 py-2 rounded-md hover:bg-orange-600 transition"
//         >
//           Go to Products →
//         </button>
//       </div>
//     );

//   return (
//     <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
//       <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* Left: Checkout Form */}
//         <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
//           <h2 className="text-xl font-semibold mb-4">Shipping Details</h2>

//           <div className="mb-5">
//             <label className="block text-gray-700 mb-2">Shipping Address</label>
//             <textarea
//               value={shippingAddress}
//               onChange={(e) => setShippingAddress(e.target.value)}
//               rows="4"
//               className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#ff823a]"
//               placeholder="Enter your delivery address..."
//             ></textarea>
//           </div>

//           <div className="mb-5">
//             <label className="block text-gray-700 mb-2">Payment Method</label>
//             <select
//               value={paymentMethod}
//               onChange={(e) => setPaymentMethod(e.target.value)}
//               className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#ff823a]"
//             >
//               <option value="Card">Card</option>
//               <option value="UPI">UPI</option>
//               <option value="Cash on Delivery">Cash on Delivery</option>
//             </select>
//           </div>

//           <button
//             onClick={handlePlaceOrder}
//             disabled={loading}
//             className={`w-full py-3 text-white rounded-lg transition ${
//               loading
//                 ? "bg-gray-400 cursor-not-allowed"
//                 : "bg-[#ff823a] hover:bg-orange-600"
//             }`}
//           >
//             {loading ? "Placing Order..." : "Place Order →"}
//           </button>
//         </div>

//         {/* Right: Cart Summary */}
//         <div className="bg-white p-6 rounded-lg shadow-md h-fit sticky top-28">
//           <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

//           {cartItems.map((item) => (
//             <div
//               key={item.cartItemId}
//               className="flex justify-between items-center mb-3 border-b pb-2"
//             >
//               <div className="flex flex-col">
//                 <span className="font-medium text-gray-800">
//                   {item.productName}
//                 </span>
//                 <span className="text-sm text-gray-500">
//                   Qty: {item.quantity}
//                 </span>
//               </div>
//               <span className="font-semibold text-[#ff823a]">
//                 ₹{(item.price * item.quantity).toLocaleString()}
//               </span>
//             </div>
//           ))}

//           <hr className="my-4 border-gray-300" />

//           <div className="flex justify-between text-lg font-semibold">
//             <span>Total</span>
//             <span className="text-[#ff823a]">₹{totalAmount.toLocaleString()}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CheckoutPage;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../api/axiosInstance";
import { useCart } from "../../context/CartContext";
import paymentApi from "../../api/paymentApi"; // ✅ Added

function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, fetchCart, clearCartCount } = useCart();

  const [shippingAddress, setShippingAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Card");
  const [loading, setLoading] = useState(false);

  // ✅ Fetch latest cart on load
  useEffect(() => {
    fetchCart();
  }, []);

  const handlePlaceOrder = async () => {
    if (!shippingAddress.trim()) {
      toast.warning("Please enter your shipping address");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/Order/place", {
        shippingAddress,
        paymentMethod,
      });

      // ✅ Extract the orderId (depending on backend structure)
      const orderId = res.data?.order?.orderId || res.data?.orderId;
      toast.success("🎉 Order placed successfully!");

      // 💳 Trigger payment automatically if method is not COD
      if (paymentMethod !== "Cash on Delivery") {
        try {
          await paymentApi.makePayment(orderId);
          toast.success("💳 Payment successful!");
          clearCartCount();
          navigate("/payment"); // ✅ Redirect to PaymentPage
        } catch (err) {
          console.error("Payment failed:", err);
          toast.error("Payment failed, but order was placed.");
          navigate("/orders");
        }
      } else {
        // 🏠 COD flow remains same
        toast.info("Order placed with Cash on Delivery.");
        clearCartCount();
        navigate("/orders");
      }
    } catch (err) {
      console.error("Order failed:", err);
      const msg =
        err.response?.data?.message || "Failed to place order. Try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * item.quantity,
    0
  );

  if (!cartItems.length)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center pt-24">
        <h2 className="text-2xl font-semibold mb-2">Your cart is empty 🛒</h2>
        <p className="text-gray-500 mb-4">Please add items before checkout.</p>
        <button
          onClick={() => navigate("/products")}
          className="bg-[#ff823a] text-white px-5 py-2 rounded-md hover:bg-orange-600 transition"
        >
          Go to Products →
        </button>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
      <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Checkout Form */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Shipping Details</h2>

          <div className="mb-5">
            <label className="block text-gray-700 mb-2">Shipping Address</label>
            <textarea
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              rows="4"
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#ff823a]"
              placeholder="Enter your delivery address..."
            ></textarea>
          </div>

          <div className="mb-5">
            <label className="block text-gray-700 mb-2">Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#ff823a]"
            >
              <option value="Card">Card</option>
              <option value="UPI">UPI</option>
              <option value="Cash on Delivery">Cash on Delivery</option>
            </select>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={loading}
            className={`w-full py-3 text-white rounded-lg transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#ff823a] hover:bg-orange-600"
            }`}
          >
            {loading ? "Placing Order..." : "Place Order →"}
          </button>
        </div>

        {/* Right: Cart Summary */}
        <div className="bg-white p-6 rounded-lg shadow-md h-fit sticky top-28">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          {cartItems.map((item) => (
            <div
              key={item.cartItemId}
              className="flex justify-between items-center mb-3 border-b pb-2"
            >
              <div className="flex flex-col">
                <span className="font-medium text-gray-800">
                  {item.productName}
                </span>
                <span className="text-sm text-gray-500">
                  Qty: {item.quantity}
                </span>
              </div>
              <span className="font-semibold text-[#ff823a]">
                ₹{(item.price * item.quantity).toLocaleString()}
              </span>
            </div>
          ))}

          <hr className="my-4 border-gray-300" />

          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span className="text-[#ff823a]">₹{totalAmount.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
