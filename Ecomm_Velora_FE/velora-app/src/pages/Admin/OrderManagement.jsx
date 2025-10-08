// import { useEffect, useState } from "react";
// import AdminLayout from "../../layouts/AdminLayout";
// import api from "../../api/axiosInstance";
// import { toast } from "react-toastify";
// import {
//   Eye,
//   RefreshCw,
//   Filter,
//   X,
//   ChevronRight,
//   ChevronLeft,
// } from "lucide-react";

// /**
//  * Admin Order Management
//  * - Shows all orders (GET /api/order)
//  * - Allows filtering by customerId or sellerId using:
//  *    GET /api/order/customer/{customerId}
//  *    GET /api/order/seller/{sellerId}
//  * - Status filter (Pending / Paid) applied client-side on fetched results
//  * - Collapsible sticky filter panel on the right
//  * - View Details modal (no product images — names/qty/price only)
//  */

// export default function OrderManagement() {
//   const [orders, setOrders] = useState([]);
//   const [visibleOrders, setVisibleOrders] = useState([]); // after status filter
//   const [loading, setLoading] = useState(true);

//   // modal
//   const [selectedOrder, setSelectedOrder] = useState(null);

//   // filter panel
//   const [filtersOpen, setFiltersOpen] = useState(false);
//   const [customerFilter, setCustomerFilter] = useState("");
//   const [sellerFilter, setSellerFilter] = useState("");
//   const [statusFilter, setStatusFilter] = useState(""); // "", "Pending", "Paid"
//   const [filterApplied, setFilterApplied] = useState(false);

//   // pagination / misc (not required but handy)
//   useEffect(() => {
//     fetchAllOrders();
//   }, []);

//   // fetch all orders
//   const fetchAllOrders = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/order");
//       const data = res.data || [];
//       // normalize dates if necessary (they should already be ISO strings)
//       setOrders(data);
//       applyStatusFilter(data, statusFilter);
//       setFilterApplied(false);
//     } catch (err) {
//       console.error("Failed to fetch orders:", err);
//       toast.error("Failed to load orders");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // apply status filter to local array
//   const applyStatusFilter = (data, status) => {
//     if (!status) {
//       setVisibleOrders(data);
//       return;
//     }
//     const lower = status.toLowerCase();
//     const filtered = data.filter((o) => (o.status || "").toLowerCase() === lower);
//     setVisibleOrders(filtered);
//   };

//   // filter by customer (server call)
//   const fetchByCustomer = async (customerId) => {
//     try {
//       setLoading(true);
//       const res = await api.get(`/order/customer/${customerId}`);
//       const data = res.data || [];
//       setOrders(data);
//       applyStatusFilter(data, statusFilter);
//     } catch (err) {
//       console.error("Failed to fetch orders by customer:", err);
//       toast.error("Failed to fetch orders for this customer");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // filter by seller (server call)
//   const fetchBySeller = async (sellerId) => {
//     try {
//       setLoading(true);
//       const res = await api.get(`/order/seller/${sellerId}`);
//       const data = res.data || [];
//       setOrders(data);
//       applyStatusFilter(data, statusFilter);
//     } catch (err) {
//       console.error("Failed to fetch orders by seller:", err);
//       toast.error("Failed to fetch orders for this seller");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Apply filters (decides which endpoint to call)
//   const applyFilters = async () => {
//     // Prefer customer filter if both provided
//     if (customerFilter.trim()) {
//       await fetchByCustomer(customerFilter.trim());
//       setFilterApplied(true);
//       setFiltersOpen(false);
//       return;
//     }
//     if (sellerFilter.trim()) {
//       await fetchBySeller(sellerFilter.trim());
//       setFilterApplied(true);
//       setFiltersOpen(false);
//       return;
//     }
//     // no customer/seller filter → fetch all and then status filter
//     await fetchAllOrders();
//     setFilterApplied(true);
//     setFiltersOpen(false);
//   };

//   // Clear filters
//   const clearFilters = async () => {
//     setCustomerFilter("");
//     setSellerFilter("");
//     setStatusFilter("");
//     setFilterApplied(false);
//     await fetchAllOrders();
//   };

//   // when status filter changes, reapply locally to currently loaded orders
//   useEffect(() => {
//     applyStatusFilter(orders, statusFilter);
//   }, [statusFilter, orders]);

//   // helpers
//   const formatCurrency = (amount) => {
//     try {
//       if (typeof amount !== "number" && typeof amount !== "string") return amount;
//       const num = Number(amount);
//       return `₹${num.toLocaleString("en-IN")}`;
//     } catch {
//       return amount;
//     }
//   };

//   const formatDate = (iso) => {
//     try {
//       const d = new Date(iso);
//       return d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
//     } catch {
//       return iso;
//     }
//   };

//   const statusBadge = (status) => {
//     const s = (status || "Pending").toLowerCase();
//     if (s === "paid" || s === "delivered") {
//       return (
//         <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
//           Paid
//         </span>
//       );
//     }
//     // default pending
//     return (
//       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
//         Pending
//       </span>
//     );
//   };

//   return (
//     <AdminLayout>
//       <div className="text-[#1F2937]">
//         {/* Header / controls */}
//         <div className="flex items-center justify-between mb-6 gap-4">
//           <div>
//             <h1 className="text-2xl font-bold">Order Management</h1>
//             <p className="text-gray-500 text-sm mt-1">
//               View and filter orders placed on Velora.
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <button
//               onClick={() => fetchAllOrders()}
//               className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-2 rounded-md shadow-sm hover:shadow-md transition text-sm"
//               title="Refresh orders"
//             >
//               <RefreshCw size={16} />
//               Refresh
//             </button>

//             <button
//               onClick={() => setFiltersOpen((s) => !s)}
//               className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition ${
//                 filterApplied
//                   ? "bg-[#6C63FF] text-white"
//                   : "bg-white border border-gray-200 text-gray-700"
//               }`}
//               title="Toggle Filters"
//             >
//               <Filter size={16} />
//               Filters
//             </button>
//           </div>
//         </div>

//         {/* Table / content */}
//         <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
//           <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-gray-200">
//             {loading ? (
//               <div className="min-h-[220px] flex items-center justify-center">
//                 <p className="text-gray-500 animate-pulse">Loading orders...</p>
//               </div>
//             ) : visibleOrders.length === 0 ? (
//               <div className="p-8 text-center text-gray-500">No orders found.</div>
//             ) : (
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
//                       Order ID
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
//                       Customer
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
//                       Total
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
//                       Date
//                     </th>
//                     <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
//                       Status
//                     </th>
//                     <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
//                       Action
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody className="bg-white divide-y divide-gray-100">
//                   {visibleOrders.map((o) => (
//                     <tr key={o.orderId} className="hover:bg-[#F9FAFB] transition">
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                         #{o.orderId}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
//                         {o.customerName || o.customer || "Unknown"}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                         {formatCurrency(o.totalAmount)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                         {formatDate(o.orderDate)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-center">
//                         {statusBadge(o.status)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-center">
//                         <button
//                           onClick={() => setSelectedOrder(o)}
//                           className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#6C63FF] text-white text-sm hover:bg-[#5a54e0] transition"
//                         >
//                           <Eye size={14} />
//                           View
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>

//         {/* ===== RIGHT-SIDED FILTER PANEL (collapsible & sticky) ===== */}
//         {/* panel overlay for small screens */}
//         {filtersOpen && (
//           <div
//             className="fixed inset-0 bg-black/40 z-40 lg:hidden"
//             onClick={() => setFiltersOpen(false)}
//           />
//         )}

//         <aside
//           className={`fixed top-24 right-6 z-50 w-[320px] max-h-[70vh] overflow-auto bg-white rounded-xl shadow-lg border border-gray-200 p-4 transition-transform duration-300
//             ${filtersOpen ? "translate-x-0" : "translate-x-[420px]"} hidden lg:block`}
//         >
//           {/* Right panel header */}
//           <div className="flex items-center justify-between mb-3">
//             <h3 className="text-lg font-semibold">Filters</h3>
//             <button
//               onClick={() => {
//                 setFiltersOpen(false);
//               }}
//               className="text-gray-500 hover:text-gray-800"
//             >
//               <X size={18} />
//             </button>
//           </div>

//           <div className="space-y-3">
//             <div>
//               <label className="text-sm text-gray-600">Customer ID</label>
//               <input
//                 value={customerFilter}
//                 onChange={(e) => setCustomerFilter(e.target.value)}
//                 placeholder="Enter customer id"
//                 className="mt-2 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
//               />
//               <p className="text-xs text-gray-400 mt-1">Exact user id (or leave blank)</p>
//             </div>

//             <div>
//               <label className="text-sm text-gray-600">Seller ID</label>
//               <input
//                 value={sellerFilter}
//                 onChange={(e) => setSellerFilter(e.target.value)}
//                 placeholder="Enter seller id"
//                 className="mt-2 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
//               />
//               <p className="text-xs text-gray-400 mt-1">Exact seller id (or leave blank)</p>
//             </div>

//             <div>
//               <label className="text-sm text-gray-600">Status</label>
//               <select
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="mt-2 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
//               >
//                 <option value="">All</option>
//                 <option value="Pending">Pending</option>
//                 <option value="Paid">Paid</option>
//               </select>
//             </div>

//             <div className="flex items-center gap-2 mt-3">
//               <button
//                 onClick={applyFilters}
//                 className="flex-1 px-3 py-2 rounded-md bg-[#6C63FF] text-white hover:bg-[#5a54e0] transition"
//               >
//                 Apply
//               </button>
//               <button
//                 onClick={clearFilters}
//                 className="px-3 py-2 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
//               >
//                 Clear
//               </button>
//             </div>
//           </div>
//         </aside>

//         {/* Mobile/Small screen filter drawer (bottom sheet style) */}
//         <div
//           className={`fixed bottom-4 right-4 z-50 lg:hidden`}
//         >
//           <button
//             onClick={() => setFiltersOpen((s) => !s)}
//             className={`flex items-center gap-2 px-3 py-2 rounded-full shadow-md text-sm ${
//               filterApplied ? "bg-[#6C63FF] text-white" : "bg-white border border-gray-200 text-gray-700"
//             }`}
//             title="Toggle Filters"
//           >
//             <Filter size={16} />
//             Filters
//           </button>
//         </div>

//         {/* ===== DETAILS MODAL ===== */}
//         {selectedOrder && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center">
//             <div
//               className="absolute inset-0 bg-black/40"
//               onClick={() => setSelectedOrder(null)}
//             />
//             <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 z-50 p-6">
//               <div className="flex items-start justify-between gap-4">
//                 <div>
//                   <h2 className="text-xl font-semibold">Order #{selectedOrder.orderId}</h2>
//                   <p className="text-sm text-gray-500 mt-1">
//                     {selectedOrder.customerName || "Unknown Customer"} • {formatDate(selectedOrder.orderDate)}
//                   </p>
//                 </div>
//                 <button
//                   onClick={() => setSelectedOrder(null)}
//                   className="text-gray-500 hover:text-gray-800"
//                 >
//                   <X size={20} />
//                 </button>
//               </div>

//               <div className="mt-4 border-t border-gray-100 pt-4">
//                 <div className="space-y-3">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm text-gray-600">Status</span>
//                     <div>{statusBadge(selectedOrder.status)}</div>
//                   </div>

//                   <div>
//                     <h3 className="text-sm font-medium text-gray-700">Items</h3>
//                     <div className="mt-2 space-y-2">
//                       {selectedOrder.items && selectedOrder.items.length > 0 ? (
//                         selectedOrder.items.map((it, idx) => (
//                           <div
//                             key={idx}
//                             className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md"
//                           >
//                             <div className="text-sm text-gray-800">{it.productName}</div>
//                             <div className="text-sm text-gray-600">Qty: {it.quantity}</div>
//                             <div className="text-sm text-gray-700">{formatCurrency(it.price)}</div>
//                           </div>
//                         ))
//                       ) : (
//                         <div className="text-sm text-gray-500">No items found.</div>
//                       )}
//                     </div>
//                   </div>

//                   <div className="flex items-center justify-between pt-3 border-t border-gray-100">
//                     <div className="text-sm text-gray-600">Total</div>
//                     <div className="text-lg font-semibold">{formatCurrency(selectedOrder.totalAmount)}</div>
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-6 flex justify-end">
//                 <button
//                   onClick={() => setSelectedOrder(null)}
//                   className="px-4 py-2 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </AdminLayout>
//   );
// }

import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";
import { Eye, RefreshCw, Filter, X } from "lucide-react";

export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [visibleOrders, setVisibleOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Filters
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [customerFilter, setCustomerFilter] = useState("");
  const [sellerFilter, setSellerFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [filterApplied, setFilterApplied] = useState(false);

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const fetchAllOrders = async () => {
    try {
      setLoading(true);
      const res = await api.get("/order");
      const data = res.data || [];
      setOrders(data);
      applyStatusFilter(data, statusFilter);
      setFilterApplied(false);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const applyStatusFilter = (data, status) => {
    if (!status) return setVisibleOrders(data);
    const filtered = data.filter(
      (o) => (o.status || "").toLowerCase() === status.toLowerCase()
    );
    setVisibleOrders(filtered);
  };

  const fetchByCustomerName = async (name) => {
    try {
      setLoading(true);
      const res = await api.get(`/order/by-customer-name/${name}`);
      const data = res.data || [];
      setOrders(data);
      applyStatusFilter(data, statusFilter);
    } catch (err) {
      console.error("Failed to fetch orders by customer name:", err);
      toast.error("Could not fetch orders for this customer");
    } finally {
      setLoading(false);
    }
  };

  const fetchBySellerName = async (name) => {
    try {
      setLoading(true);
      const res = await api.get(`/order/by-seller-name/${name}`);
      const data = res.data || [];
      setOrders(data);
      applyStatusFilter(data, statusFilter);
    } catch (err) {
      console.error("Failed to fetch orders by seller name:", err);
      toast.error("Could not fetch orders for this seller");
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = async () => {
    if (customerFilter.trim()) {
      await fetchByCustomerName(customerFilter.trim());
    } else if (sellerFilter.trim()) {
      await fetchBySellerName(sellerFilter.trim());
    } else {
      await fetchAllOrders();
    }
    setFilterApplied(true);
    setFiltersOpen(false);
  };

  const clearFilters = async () => {
    setCustomerFilter("");
    setSellerFilter("");
    setStatusFilter("");
    setFilterApplied(false);
    await fetchAllOrders();
  };

  useEffect(() => {
    applyStatusFilter(orders, statusFilter);
  }, [statusFilter, orders]);

  const formatCurrency = (amount) => {
    const num = Number(amount || 0);
    return `₹${num.toLocaleString("en-IN")}`;
  };

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const statusBadge = (status) => {
    const s = (status || "Pending").toLowerCase();
    if (s === "paid" || s === "delivered")
      return (
        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
          Delivered
        </span>
      );
    return (
      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
        Pending
      </span>
    );
  };

  return (
    <AdminLayout>
      <div className="text-[#1F2937] px-6 pt-8 pb-12">
        {/* Page header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Order Management</h1>
            <p className="text-gray-500 text-sm mt-1">
              Manage and review all customer orders.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchAllOrders}
              className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-2 rounded-md shadow-sm hover:shadow-md transition text-sm"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <button
              onClick={() => setFiltersOpen((s) => !s)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition ${
                filterApplied
                  ? "bg-[#6C63FF] text-white"
                  : "bg-white border border-gray-200 text-gray-700"
              }`}
            >
              <Filter size={16} />
              Filters
            </button>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-x-auto mx-auto max-w-[95%]">
          {loading ? (
            <div className="min-h-[220px] flex items-center justify-center">
              <p className="text-gray-500 animate-pulse">Loading orders...</p>
            </div>
          ) : visibleOrders.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No orders found.</div>
          ) : (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {["Order ID", "Customer", "Seller", "Total", "Date", "Status", "Action"].map(
                    (header) => (
                      <th
                        key={header}
                        className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                      >
                        {header}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-gray-100">
                {visibleOrders.map((o) => (
                  <tr key={o.orderId} className="hover:bg-[#F9FAFB] transition">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      #{o.orderId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                      {o.customerName || "Unknown"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                      {/* ✅ new seller field support */}
                      {o.items && o.items[0]?.sellerName
                        ? o.items[0].sellerName
                        : "—"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {formatCurrency(o.totalAmount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {formatDate(o.orderDate)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      {statusBadge(o.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#6C63FF] text-white text-sm hover:bg-[#5a54e0] transition"
                      >
                        <Eye size={14} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* ===== RIGHT-SIDE FILTER PANEL ===== */}
        {filtersOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={() => setFiltersOpen(false)}
          />
        )}

        <aside
          className={`fixed top-24 right-6 z-50 w-[320px] max-h-[70vh] overflow-auto bg-white rounded-xl shadow-lg border border-gray-200 p-4 transition-transform duration-300
          ${filtersOpen ? "translate-x-0" : "translate-x-[420px]"} hidden lg:block`}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Filters</h3>
            <button
              onClick={() => setFiltersOpen(false)}
              className="text-gray-500 hover:text-gray-800"
            >
              <X size={18} />
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600">Customer Name</label>
              <input
                value={customerFilter}
                onChange={(e) => setCustomerFilter(e.target.value)}
                placeholder="Enter customer name"
                className="mt-2 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Seller Name</label>
              <input
                value={sellerFilter}
                onChange={(e) => setSellerFilter(e.target.value)}
                placeholder="Enter seller name"
                className="mt-2 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="mt-2 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
              >
                <option value="">All</option>
                <option value="Pending">Pending</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>

            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={applyFilters}
                className="flex-1 px-3 py-2 rounded-md bg-[#6C63FF] text-white hover:bg-[#5a54e0] transition"
              >
                Apply
              </button>
              <button
                onClick={clearFilters}
                className="px-3 py-2 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
              >
                Clear
              </button>
            </div>
          </div>
        </aside>

        {/* ===== DETAILS MODAL ===== */}
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setSelectedOrder(null)}
            />
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 z-50 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">
                    Order #{selectedOrder.orderId}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {selectedOrder.customerName || "Unknown Customer"} •{" "}
                    {formatDate(selectedOrder.orderDate)}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="text-gray-500 hover:text-gray-800"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-4 border-t border-gray-100 pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Status</span>
                  <div>{statusBadge(selectedOrder.status)}</div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700">Items</h3>
                  <div className="mt-2 space-y-2">
                    {selectedOrder.items?.length > 0 ? (
                      selectedOrder.items.map((it, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md"
                        >
                          <div className="text-sm text-gray-800">
                            {it.productName}
                          </div>
                          <div className="text-sm text-gray-600">
                            Qty: {it.quantity}
                          </div>
                          <div className="text-sm text-gray-700">
                            {formatCurrency(it.price)}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-sm text-gray-500">No items found.</div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="text-sm text-gray-600">Total</div>
                  <div className="text-lg font-semibold">
                    {formatCurrency(selectedOrder.totalAmount)}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="px-4 py-2 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
