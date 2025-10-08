// import { useEffect, useState } from "react";
// import paymentApi from "../../api/paymentApi";
// import { toast } from "react-toastify";

// function PaymentPage() {
//   const [payments, setPayments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchPayments = async () => {
//       try {
//         const res = await paymentApi.getMyPayments();
//         setPayments(res.data || []);
//       } catch (err) {
//         toast.error("Failed to load payments");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchPayments();
//   }, []);

//   if (loading)
//     return <p className="text-center mt-20 text-gray-500">Loading payments...</p>;

//   if (!payments.length)
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen pt-24">
//         <h2 className="text-gray-600 text-xl mb-4">No payments yet 💳</h2>
//         <p className="text-gray-500 mb-6">Your payment history will appear here after checkout.</p>
//         <a
//           href="/orders"
//           className="px-6 py-2 rounded-md bg-[#000000] text-white hover:bg-[#ff823a] transition"
//         >
//           View Orders →
//         </a>
//       </div>
//     );

//   return (
//     <div className="max-w-5xl mx-auto pt-28 pb-16 px-4">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">My Payments</h1>

//       <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
//         {payments.map((p) => (
//           <div
//             key={p.paymentId}
//             className="flex justify-between items-center border-b pb-3 last:border-0"
//           >
//             <div>
//               <p className="font-semibold text-gray-800">Order #{p.orderId}</p>
//               <p className="text-sm text-gray-500">
//                 {new Date(p.paymentDate).toLocaleString()}
//               </p>
//             </div>
//             <div className="text-right">
//               <p className="font-bold text-[#ff823a]">₹{p.amount}</p>
//               <p
//                 className={`text-sm font-medium ${
//                   p.status === "Paid" ? "text-green-600" : "text-yellow-600"
//                 }`}
//               >
//                 {p.status}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default PaymentPage;

// import { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import paymentApi from "../../api/paymentApi";

// function PaymentPage() {
//   const [payments, setPayments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // ✅ Fetch customer payments
//   useEffect(() => {
//     const fetchPayments = async () => {
//       try {
//         const res = await paymentApi.getMyPayments();
//         setPayments(res.data || []);
//       } catch (err) {
//         console.error("Error fetching payments:", err);
//         toast.error("Failed to load payment history");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchPayments();
//   }, []);

//   // ✅ Loading state
//   if (loading)
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <p className="text-gray-500 text-lg animate-pulse">
//           Loading payment history...
//         </p>
//       </div>
//     );

//   // ✅ Empty state
//   if (!payments.length)
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen pt-28">
//         <h2 className="text-2xl font-semibold text-gray-700 mb-2">
//           No payments yet 💳
//         </h2>
//         <p className="text-gray-500 mb-6">
//           Your completed payments will appear here after checkout.
//         </p>
//         <a
//           href="/orders"
//           className="px-6 py-2 rounded-lg bg-[#ff823a] text-white font-semibold hover:bg-orange-600 transition"
//         >
//           View My Orders →
//         </a>
//       </div>
//     );

//   // ✅ Payments list
//   return (
//     <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 font-poppins">
//       <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
//         My Payments
//       </h1>

//       <div className="bg-white rounded-2xl shadow-md overflow-hidden">
//         <div className="grid grid-cols-1 divide-y divide-gray-200">
//           {payments.map((p) => (
//             <div
//               key={p.paymentId}
//               className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-6 py-4 hover:bg-gray-50 transition-all duration-200"
//             >
//               {/* LEFT - Payment Info */}
//               <div className="space-y-1">
//                 <p className="text-lg font-semibold text-gray-800">
//                   Order #{p.orderId}
//                 </p>
//                 <p className="text-sm text-gray-500">
//                   {new Date(p.paymentDate).toLocaleString()}
//                 </p>
//               </div>

//               {/* RIGHT - Payment Amount & Status */}
//               <div className="text-right mt-3 sm:mt-0">
//                 <p className="text-[#ff823a] font-bold text-lg">
//                   ₹{p.amount.toLocaleString()}
//                 </p>
//                 <span
//                   className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-medium ${
//                     p.status?.toLowerCase() === "paid"
//                       ? "bg-green-100 text-green-700"
//                       : p.status?.toLowerCase() === "pending"
//                       ? "bg-yellow-100 text-yellow-700"
//                       : "bg-gray-100 text-gray-700"
//                   }`}
//                 >
//                   {p.status || "Unknown"}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default PaymentPage;

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import paymentApi from "../../api/paymentApi";

function PaymentPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch customer payments
  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await paymentApi.getMyPayments();
        setPayments(res.data || []);
      } catch (err) {
        console.error("Error fetching payments:", err);
        toast.error("Failed to load payment history");
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  // ✅ Loading state
  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500 text-lg animate-pulse">
          Loading payment history...
        </p>
      </div>
    );

  // ✅ Empty state
  if (!payments.length)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pt-28">
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">
          No payments yet 💳
        </h2>
        <p className="text-gray-500 mb-6">
          Your completed payments will appear here after checkout or “Pay Now”.
        </p>
        <a
          href="/orders"
          className="px-6 py-2 rounded-lg bg-[#ff823a] text-white font-semibold hover:bg-orange-600 transition"
        >
          View My Orders →
        </a>
      </div>
    );

  // ✅ Payments list
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 font-poppins">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
        My Payments
      </h1>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="grid grid-cols-1 divide-y divide-gray-200">
          {payments.map((p) => (
            <div
              key={p.paymentId}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-6 py-4 hover:bg-gray-50 transition-all duration-200"
            >
              {/* LEFT - Payment Info */}
              <div className="space-y-1">
                <p className="text-lg font-semibold text-gray-800">
                  Order #{p.orderId}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(p.paymentDate).toLocaleString()}
                </p>
                {p.method && (
                  <p className="text-sm text-gray-500">
                    Method:{" "}
                    <span className="font-medium text-gray-700">
                      {p.method}
                    </span>
                  </p>
                )}
                {p.transactionId && (
                  <p className="text-sm text-gray-500">
                    Transaction ID:{" "}
                    <span className="font-medium text-gray-700">
                      {p.transactionId}
                    </span>
                  </p>
                )}
              </div>

              {/* RIGHT - Payment Amount & Status */}
              <div className="text-right mt-3 sm:mt-0">
                <p className="text-[#ff823a] font-bold text-lg">
                  ₹{p.amount.toLocaleString()}
                </p>
                <span
                  className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-medium ${
                    p.status?.toLowerCase() === "paid"
                      ? "bg-green-100 text-green-700"
                      : p.status?.toLowerCase() === "pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {p.status || "Unknown"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Back button */}
      <div className="text-center mt-10">
        <a
          href="/orders"
          className="inline-block px-6 py-2 rounded-lg border border-[#ff823a] text-[#ff823a] font-semibold hover:bg-[#ff823a] hover:text-white transition"
        >
          ← Back to Orders
        </a>
      </div>
    </div>
  );
}

export default PaymentPage;
