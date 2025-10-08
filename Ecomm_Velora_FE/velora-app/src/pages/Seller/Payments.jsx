// import { useEffect, useState } from "react";
// import api from "../../api/axiosInstance";
// import { toast } from "react-toastify";

// function Payments() {
//   const [payments, setPayments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   //  Fetch seller’s payments
//   useEffect(() => {
//     const fetchPayments = async () => {
//       try {
//         const res = await api.get("/payment/my-seller");
//         setPayments(res.data || []);
//       } catch (err) {
//         console.error("Error fetching payments:", err);
//         toast.error("Failed to load payments");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchPayments();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-[#0a0015]">
//         <p className="text-purple-300 text-lg animate-pulse">
//           Loading payments...
//         </p>
//       </div>
//     );
//   }

// // ✅ Summary Calculations (Paid Only)
// const paidPayments = payments.filter(
//   (p) => p.status?.toLowerCase() === "paid"
// );

// const totalPaid = paidPayments.reduce((sum, p) => sum + (p.amount || 0), 0);

// const pendingCount = payments.filter(
//   (p) => p.status?.toLowerCase() === "pending"
// ).length;

// const failedCount = payments.filter(
//   (p) => p.status?.toLowerCase() === "failed"
// ).length;

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-[#090013] via-[#110020] to-[#18002a] text-gray-200 pt-28 pb-16 px-6 sm:px-10">
//       <h1 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-violet-400 via-pink-500 to-purple-600 text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(200,0,255,0.6)]">
//         Payments Dashboard
//       </h1>

//       {/* ===== SUMMARY CARDS ===== */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
//         <div className="bg-black rounded-2xl p-6 shadow-[0_0_20px_rgba(138,43,226,0.4)] hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition">
//           <h3 className="text-sm uppercase tracking-wider text-gray-400">
//             Total Earnings
//           </h3>
//           <p className="text-4xl font-bold text-purple-400 mt-2">
//             ₹{totalPaid.toLocaleString()}
//           </p>
//         </div>

//         <div className="bg-black rounded-2xl p-6 shadow-[0_0_20px_rgba(138,43,226,0.4)] hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition">
//           <h3 className="text-sm uppercase tracking-wider text-gray-400">
//             Pending Payments
//           </h3>
//           <p className="text-4xl font-bold text-yellow-400 mt-2">
//             {pendingCount}
//           </p>
//         </div>

//         <div className="bg-black rounded-2xl p-6 shadow-[0_0_20px_rgba(138,43,226,0.4)] hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition">
//           <h3 className="text-sm uppercase tracking-wider text-gray-400">
//             Failed Payments
//           </h3>
//           <p className="text-4xl font-bold text-pink-400 mt-2">
//             {failedCount}
//           </p>
//         </div>
//       </div>

//       {/* ===== PAYMENTS LIST ===== */}
//       {payments.length === 0 ? (
//         <p className="text-gray-400 text-center text-lg italic">
//           No payments found.
//         </p>
//       ) : (
//         <div className="space-y-8">
//           {payments.map((payment) => (
//             <div
//               key={payment.paymentId}
//               className="bg-black/70 rounded-2xl shadow-[0_0_25px_rgba(147,51,234,0.4)] p-6 backdrop-blur-md hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition-all"
//             >
//               {/* Header */}
//               <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-700 pb-4 mb-4">
//                 <div>
//                   <h2 className="text-xl font-bold text-violet-400">
//                     Payment #{payment.paymentId}
//                   </h2>
//                   <p className="text-gray-400 text-sm mt-1">
//                     Order ID:{" "}
//                     <span className="text-pink-400 font-medium">
//                       #{payment.orderId}
//                     </span>
//                   </p>

//                   {/*  Added Customer Name (new line) */}
//                   {payment.customerName && (
//                     <p className="text-gray-400 text-sm mt-1">
//                       Customer:{" "}
//                       <span className="text-pink-400 font-medium">
//                         {payment.customerName}
//                       </span>
//                     </p>
//                   )}

//                   <p className="text-gray-400 text-sm mt-1">
//                     Date:{" "}
//                     <span className="text-gray-300">
//                       {new Date(payment.paymentDate).toLocaleString()}
//                     </span>
//                   </p>
//                 </div>

//                 <div className="mt-3 sm:mt-0">
//                   <span
//                     className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
//                       payment.status === "Paid"
//                         ? "bg-green-500/20 text-green-300"
//                         : payment.status === "Pending"
//                         ? "bg-yellow-500/20 text-yellow-300"
//                         : "bg-red-500/20 text-red-300"
//                     }`}
//                   >
//                     {payment.status}
//                   </span>
//                 </div>
//               </div>

//               {/* Amount */}
//               <div className="flex flex-col sm:flex-row justify-between items-center">
//                 <p className="text-lg font-semibold text-gray-300">
//                   Amount:{" "}
//                   <span className="text-[#ff823a] font-bold">
//                     ₹{payment.amount.toLocaleString()}
//                   </span>
//                 </p>
//                 <button
//                   onClick={() =>
//                     toast.info("Payment details feature coming soon!")
//                   }
//                   className="mt-4 sm:mt-0 px-5 py-2 rounded-md bg-black text-white hover:bg-[#ff823a] transition-all shadow-[0_0_10px_rgba(255,20,147,0.4)] hover:shadow-[0_0_20px_rgba(255,20,147,0.6)]"
//                 >
//                   View Details
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";

function Payments() {
  const [payments, setPayments] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPaymentsAndOrders = async () => {
      try {
        const [payRes, orderRes] = await Promise.all([
          api.get("/payment/my-seller"),
          api.get("/Order/my-seller"),
        ]);
        setPayments(payRes.data || []);
        setOrders(orderRes.data || []);
      } catch (err) {
        console.error("Error fetching payments or orders:", err);
        toast.error("Failed to load payments");
      } finally {
        setLoading(false);
      }
    };
    fetchPaymentsAndOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#0a0015]">
        <p className="text-purple-300 text-lg animate-pulse">
          Loading payments...
        </p>
      </div>
    );
  }

  // ✅ Total earnings (same as dashboard)
  const totalPaid = orders
    .filter((order) => order.status?.toLowerCase() === "paid")
    .reduce((sum, order) => sum + (order.totalAmount || 0), 0);

  const pendingCount = payments.filter(
    (p) => p.status?.toLowerCase() === "pending"
  ).length;
  const failedCount = payments.filter(
    (p) => p.status?.toLowerCase() === "failed"
  ).length;

  // ✅ Calculate seller-specific amount for each payment
  const getSellerSpecificAmount = (payment) => {
    const relatedOrder = orders.find(
      (o) => o.orderId === payment.orderId || o.id === payment.orderId
    );
    if (!relatedOrder) return payment.amount || 0;

    // detect possible items field
    const items =
      relatedOrder.items ||
      relatedOrder.orderItems ||
      relatedOrder.products ||
      [];

    // detect seller id
    const sellerId =
      payment.sellerId ||
      relatedOrder.sellerId ||
      (payment.seller && payment.seller.sellerId);

    if (!sellerId || !Array.isArray(items) || items.length === 0)
      return payment.amount || relatedOrder.totalAmount || 0;

    // sum only this seller's products
    const sellerTotal = items.reduce((sum, item) => {
      const itemSellerId =
        item.sellerId ||
        item.seller?.sellerId ||
        item.seller?.id ||
        item.vendorId;
      const itemPrice = item.price || item.unitPrice || item.productPrice || 0;
      const itemQty = item.quantity || item.qty || 1;
      if (itemSellerId === sellerId) {
        return sum + itemPrice * itemQty;
      }
      return sum;
    }, 0);

    return sellerTotal || 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#090013] via-[#110020] to-[#18002a] text-gray-200 pt-28 pb-16 px-6 sm:px-10">
      <h1 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-violet-400 via-pink-500 to-purple-600 text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(200,0,255,0.6)]">
        Payments Dashboard
      </h1>

      {/* ===== SUMMARY CARDS ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
        <div className="bg-black rounded-2xl p-6 shadow-[0_0_20px_rgba(138,43,226,0.4)] hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition">
          <h3 className="text-sm uppercase tracking-wider text-gray-400">
            Total Earnings (Paid Only)
          </h3>
          <p className="text-4xl font-bold text-purple-400 mt-2">
            ₹{totalPaid.toLocaleString()}
          </p>
        </div>

        <div className="bg-black rounded-2xl p-6 shadow-[0_0_20px_rgba(138,43,226,0.4)] hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition">
          <h3 className="text-sm uppercase tracking-wider text-gray-400">
            Pending Payments
          </h3>
          <p className="text-4xl font-bold text-yellow-400 mt-2">
            {pendingCount}
          </p>
        </div>

        <div className="bg-black rounded-2xl p-6 shadow-[0_0_20px_rgba(138,43,226,0.4)] hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition">
          <h3 className="text-sm uppercase tracking-wider text-gray-400">
            Failed Payments
          </h3>
          <p className="text-4xl font-bold text-pink-400 mt-2">
            {failedCount}
          </p>
        </div>
      </div>

      {/* ===== PAYMENTS LIST ===== */}
      {payments.length === 0 ? (
        <p className="text-gray-400 text-center text-lg italic">
          No payments found.
        </p>
      ) : (
        <div className="space-y-8">
          {payments.map((payment) => {
            const sellerSpecificAmount = getSellerSpecificAmount(payment);
            return (
              <div
                key={payment.paymentId}
                className="bg-black/70 rounded-2xl shadow-[0_0_25px_rgba(147,51,234,0.4)] p-6 backdrop-blur-md hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition-all"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-700 pb-4 mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-violet-400">
                      Payment #{payment.paymentId}
                    </h2>
                    <p className="text-gray-400 text-sm mt-1">
                      Order ID:{" "}
                      <span className="text-pink-400 font-medium">
                        #{payment.orderId}
                      </span>
                    </p>

                    {payment.customerName && (
                      <p className="text-gray-400 text-sm mt-1">
                        Customer:{" "}
                        <span className="text-pink-400 font-medium">
                          {payment.customerName}
                        </span>
                      </p>
                    )}

                    <p className="text-gray-400 text-sm mt-1">
                      Date:{" "}
                      <span className="text-gray-300">
                        {new Date(payment.paymentDate).toLocaleString()}
                      </span>
                    </p>
                  </div>

                  <div className="mt-3 sm:mt-0">
                    <span
                      className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
                        payment.status === "Paid"
                          ? "bg-green-500/20 text-green-300"
                          : payment.status === "Pending"
                          ? "bg-yellow-500/20 text-yellow-300"
                          : "bg-red-500/20 text-red-300"
                      }`}
                    >
                      {payment.status}
                    </span>
                  </div>
                </div>

                {/* ✅ Corrected Amount for This Seller */}
                <div className="flex flex-col sm:flex-row justify-between items-center">
                  <p className="text-lg font-semibold text-gray-300">
                    Amount:{" "}
                    <span className="text-[#ff823a] font-bold">
                      ₹{sellerSpecificAmount.toLocaleString()}
                    </span>
                  </p>
                  <button
                    onClick={() =>
                      toast.info("Payment details feature coming soon!")
                    }
                    className="mt-4 sm:mt-0 px-5 py-2 rounded-md bg-black text-white hover:bg-[#ff823a] transition-all shadow-[0_0_10px_rgba(255,20,147,0.4)] hover:shadow-[0_0_20px_rgba(255,20,147,0.6)]"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Payments;

