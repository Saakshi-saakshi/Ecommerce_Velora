// import { useEffect, useState } from "react";
// import api from "../../api/axiosInstance";
// import { toast } from "react-toastify";

// function OrdersList() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // ✅ Fetch Orders
//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const res = await api.get("/Order/my");
//         setOrders(res.data || []);
//       } catch (err) {
//         console.error("Error fetching orders:", err);
//         toast.error("Failed to load your orders");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchOrders();
//   }, []);

//   // ✅ Loading State
//   if (loading)
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <p className="text-gray-500">Loading your orders...</p>
//       </div>
//     );

//   // ✅ Empty Orders
//   if (!orders.length)
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen pt-24">
//         <h2 className="text-gray-600 text-xl mb-4">No orders yet 😔</h2>
//         <p className="text-gray-500 mb-6">Start shopping and place your first order!</p>
//         <a
//           href="/products"
//           className="px-6 py-2 rounded-md bg-[#000000] text-white hover:bg-[#ff823a] transition"
//         >
//           Shop Now →
//         </a>
//       </div>
//     );

//   return (
//     <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
//       <h1 className="text-3xl font-bold mb-8">My Orders</h1>

//       {orders.map((order) => (
//         <div
//           key={order.orderId}
//           className="bg-white shadow-md rounded-xl mb-8 p-6 hover:shadow-lg transition"
//         >
//           {/* ---------- Order Header ---------- */}
//           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 border-b pb-3">
//             <div>
//               <p className="font-semibold text-lg text-gray-800">
//                 Order ID: #{order.orderId}
//               </p>
//               <p className="text-sm text-gray-500">
//                 Placed on: {new Date(order.orderDate).toLocaleString()}
//               </p>
//             </div>
//             <div className="text-right mt-2 sm:mt-0">
//               <span
//                 className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
//                   order.status === "Pending"
//                     ? "bg-yellow-100 text-yellow-800"
//                     : order.status === "Completed"
//                     ? "bg-green-100 text-green-800"
//                     : "bg-gray-200 text-gray-700"
//                 }`}
//               >
//                 {order.status}
//               </span>
//             </div>
//           </div>

//           {/* ---------- Items ---------- */}
//           <div className="space-y-4">
//             {order.items.map((item, idx) => (
//               <div
//                 key={idx}
//                 className="flex flex-col sm:flex-row items-center sm:items-start gap-4 border-b pb-4 last:border-0"
//               >
//                 <img
//                   src={item.imageUrl || "/placeholder.png"}
//                   alt={item.productName}
//                   className="w-28 h-28 object-contain rounded-md border"
//                 />

//                 <div className="flex-1 w-full sm:w-auto text-center sm:text-left">
//                   <h3 className="font-semibold text-gray-800">
//                     {item.productName}
//                   </h3>
//                   <p className="text-gray-600 text-sm mt-1">
//                     Quantity: <span className="font-medium">{item.quantity}</span>
//                   </p>
//                   <p className="text-[#ff823a] font-semibold mt-1">
//                     ₹{item.price}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* ---------- Footer ---------- */}
//           <div className="mt-6 flex flex-col sm:flex-row justify-between items-center border-t pt-4">
//             <p className="text-gray-700 text-lg font-semibold">
//               Total: <span className="text-[#ff823a]">₹{order.totalAmount}</span>
//             </p>

//             <button
//               onClick={() => toast.info("Feature coming soon!")}
//               className="mt-4 sm:mt-0 px-5 py-2 rounded-md bg-black text-white hover:bg-[#ff823a] transition"
//             >
//               View Details
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default OrdersList;

// import { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import orderApi from "../../api/orderApi"; // ✅ imported instead of axiosInstance

// function OrdersList() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // ✅ Fetch Orders (same logic, just via orderApi)
//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const res = await orderApi.getMyOrders(); // ✅ changed here only
//         setOrders(res.data || []);
//       } catch (err) {
//         console.error("Error fetching orders:", err);
//         toast.error("Failed to load your orders");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchOrders();
//   }, []);

//   // ✅ Loading State
//   if (loading)
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <p className="text-gray-500">Loading your orders...</p>
//       </div>
//     );

//   // ✅ Empty Orders
//   if (!orders.length)
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen pt-24">
//         <h2 className="text-gray-600 text-xl mb-4">No orders yet 😔</h2>
//         <p className="text-gray-500 mb-6">Start shopping and place your first order!</p>
//         <a
//           href="/products"
//           className="px-6 py-2 rounded-md bg-[#000000] text-white hover:bg-[#ff823a] transition"
//         >
//           Shop Now →
//         </a>
//       </div>
//     );

//   return (
//     <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
//       <h1 className="text-3xl font-bold mb-8">My Orders</h1>

//       {orders.map((order) => (
//         <div
//           key={order.orderId}
//           className="bg-white shadow-md rounded-xl mb-8 p-6 hover:shadow-lg transition"
//         >
//           {/* ---------- Order Header ---------- */}
//           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 border-b pb-3">
//             <div>
//               <p className="font-semibold text-lg text-gray-800">
//                 Order ID: #{order.orderId}
//               </p>
//               <p className="text-sm text-gray-500">
//                 Placed on: {new Date(order.orderDate).toLocaleString()}
//               </p>
//             </div>
//             <div className="text-right mt-2 sm:mt-0">
//               <span
//                 className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
//                   order.status === "Pending"
//                     ? "bg-yellow-100 text-yellow-800"
//                     : order.status === "Completed"
//                     ? "bg-green-100 text-green-800"
//                     : "bg-gray-200 text-gray-700"
//                 }`}
//               >
//                 {order.status}
//               </span>
//             </div>
//           </div>

//           {/* ---------- Items ---------- */}
//           <div className="space-y-4">
//             {order.items.map((item, idx) => (
//               <div
//                 key={idx}
//                 className="flex flex-col sm:flex-row items-center sm:items-start gap-4 border-b pb-4 last:border-0"
//               >
//                 <img
//                   src={item.imageUrl || "/placeholder.png"}
//                   alt={item.productName}
//                   className="w-28 h-28 object-contain rounded-md border"
//                 />

//                 <div className="flex-1 w-full sm:w-auto text-center sm:text-left">
//                   <h3 className="font-semibold text-gray-800">
//                     {item.productName}
//                   </h3>
//                   <p className="text-gray-600 text-sm mt-1">
//                     Quantity: <span className="font-medium">{item.quantity}</span>
//                   </p>
//                   <p className="text-[#ff823a] font-semibold mt-1">
//                     ₹{item.price}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* ---------- Footer ---------- */}
//           <div className="mt-6 flex flex-col sm:flex-row justify-between items-center border-t pt-4">
//             <p className="text-gray-700 text-lg font-semibold">
//               Total: <span className="text-[#ff823a]">₹{order.totalAmount}</span>
//             </p>

//             <button
//               onClick={() => toast.info("Feature coming soon!")}
//               className="mt-4 sm:mt-0 px-5 py-2 rounded-md bg-black text-white hover:bg-[#ff823a] transition"
//             >
//               View Details
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default OrdersList;

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import orderApi from "../../api/orderApi"; // ✅ existing import
import api from "../../api/axiosInstance"; // ✅ added for payment call
import { useNavigate } from "react-router-dom"; // ✅ added navigation

function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Fetch Orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await orderApi.getMyOrders();
        setOrders(res.data || []);
      } catch (err) {
        console.error("Error fetching orders:", err);
        toast.error("Failed to load your orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // ✅ Loading State
  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500">Loading your orders...</p>
      </div>
    );

  // ✅ Empty Orders
  if (!orders.length)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pt-24">
        <h2 className="text-gray-600 text-xl mb-4">No orders yet 😔</h2>
        <p className="text-gray-500 mb-6">
          Start shopping and place your first order!
        </p>
        <a
          href="/products"
          className="px-6 py-2 rounded-md bg-[#000000] text-white hover:bg-[#ff823a] transition"
        >
          Shop Now →
        </a>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {orders.map((order) => (
        <div
          key={order.orderId}
          className="bg-white shadow-md rounded-xl mb-8 p-6 hover:shadow-lg transition"
        >
          {/* ---------- Order Header ---------- */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 border-b pb-3">
            <div>
              <p className="font-semibold text-lg text-gray-800">
                Order ID: #{order.orderId}
              </p>
              <p className="text-sm text-gray-500">
                Placed on: {new Date(order.orderDate).toLocaleString()}
              </p>
            </div>
            <div className="text-right mt-2 sm:mt-0">
              <span
                className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
                  order.status === "Pending"
                    ? "bg-yellow-100 text-yellow-800"
                    : order.status === "Paid"
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {order.status}
              </span>
            </div>
          </div>

          {/* ---------- Items ---------- */}
          <div className="space-y-4">
            {order.items.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-4 border-b pb-4 last:border-0"
              >
                <img
                  src={item.imageUrl || "/placeholder.png"}
                  alt={item.productName}
                  className="w-28 h-28 object-contain rounded-md border"
                />

                <div className="flex-1 w-full sm:w-auto text-center sm:text-left">
                  <h3 className="font-semibold text-gray-800">
                    {item.productName}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Quantity:{" "}
                    <span className="font-medium">{item.quantity}</span>
                  </p>
                  <p className="text-[#ff823a] font-semibold mt-1">
                    ₹{item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* ---------- Footer ---------- */}
          <div className="mt-6 flex flex-col sm:flex-row justify-between items-center border-t pt-4 gap-3">
            <p className="text-gray-700 text-lg font-semibold">
              Total:{" "}
              <span className="text-[#ff823a]">₹{order.totalAmount}</span>
            </p>

            <div className="flex flex-wrap gap-3 mt-3 sm:mt-0">
              {/* ✅ View Details Button */}
              <button
                onClick={() => toast.info("Feature coming soon!")}
                className="px-5 py-2 rounded-md bg-black text-white hover:bg-[#ff823a] transition"
              >
                View Details
              </button>

              {/* ✅ Pay Now button for pending orders */}
              {order.status === "Pending" && (
                <button
                  onClick={async () => {
                    try {
                      const res = await api.post("/Payment/make", {
                        orderId: order.orderId,
                      });
                      toast.success("Payment successful!");
                      setOrders((prev) =>
                        prev.map((o) =>
                          o.orderId === order.orderId
                            ? { ...o, status: "Paid" }
                            : o
                        )
                      );
                      setTimeout(() => navigate("/payment"), 1000);
                    } catch (err) {
                      const msg =
                        err.response?.data?.message || "Payment failed.";
                      toast.error(msg);
                    }
                  }}
                  className="px-5 py-2 rounded-md bg-[#ff823a] text-white hover:bg-orange-600 transition"
                >
                  Pay Now
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrdersList;
