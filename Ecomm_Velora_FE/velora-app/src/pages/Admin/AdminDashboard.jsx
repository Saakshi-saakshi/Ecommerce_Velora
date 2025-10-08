import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";
import {
  ShoppingCart,
  DollarSign,
  Users,
  Tag,
  RefreshCw,
  Filter,
  X,
  Eye
} from "lucide-react";

/**
 * Admin Dashboard
 * - Summary cards: total orders, total revenue (only Paid), users, categories
 * - Recent orders table (latest 5) with filters (sticky & collapsible)
 * - Uses existing admin color theme (#6C63FF light/dark accents)
 */

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [payments, setPayments] = useState([]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Dashboard filters (client-side)
  const [customerFilter, setCustomerFilter] = useState("");
  const [sellerFilter, setSellerFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState(""); // "", "Pending", "Paid"

  // modal / view
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Fetch all data in parallel
  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [ordersRes, paymentsRes, usersRes, catsRes] = await Promise.all([
        api.get("/order"),
        api.get("/payment/all"),
        api.get("/auth/all-users"),
        api.get("/category"),
      ]);

      setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : []);
      setPayments(Array.isArray(paymentsRes.data) ? paymentsRes.data : []);
      setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
      setCategories(Array.isArray(catsRes.data) ? catsRes.data : []);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  // Derived metrics
  const totalOrders = orders.length;
  const totalUsers = users.length;
  const totalCategories = categories.length;

  // Revenue: sum only Paid payments (case-insensitive)
  const totalRevenue = useMemo(() => {
    if (!Array.isArray(payments)) return 0;
    return payments
      .filter((p) => (p.status || "").toLowerCase() === "paid")
      .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  }, [payments]);

  // Recent orders (sorted by date desc)
  const recentOrdersSorted = useMemo(() => {
    return [...orders].sort((a, b) => {
      const da = a.orderDate ? new Date(a.orderDate).getTime() : 0;
      const db = b.orderDate ? new Date(b.orderDate).getTime() : 0;
      return db - da;
    });
  }, [orders]);

  // Helper to extract seller name(s) for an order
  const getSellerNames = (order) => {
    try {
      if (!order.items || !Array.isArray(order.items) || order.items.length === 0)
        return "Unknown";
      const sellers = order.items
        .map((it) => it.sellerName || (it.product && it.product.sellerName) || null)
        .filter(Boolean);
      const unique = [...new Set(sellers)];
      return unique.length === 0 ? "Unknown" : unique.join(", ");
    } catch {
      return "Unknown";
    }
  };

  // Client-side filter applied to recent orders
  const filteredOrders = useMemo(() => {
    let arr = recentOrdersSorted;
    if (customerFilter.trim()) {
      const q = customerFilter.trim().toLowerCase();
      arr = arr.filter((o) => (o.customerName || o.user?.fullName || "").toLowerCase().includes(q));
    }
    if (sellerFilter.trim()) {
      const q = sellerFilter.trim().toLowerCase();
      arr = arr.filter((o) =>
        (o.items || []).some((it) => (it.sellerName || (it.product?.seller?.fullName) || "").toLowerCase().includes(q))
      );
    }
    if (statusFilter) {
      const q = statusFilter.toLowerCase();
      arr = arr.filter((o) => ((o.status || "").toLowerCase() === q));
    }
    return arr;
  }, [recentOrdersSorted, customerFilter, sellerFilter, statusFilter]);

  // Only show top 5 in recent orders table by default
  const recentToShow = filteredOrders.slice(0, 5);

  // helpers for formatting
  const formatCurrency = (amount) => {
    const num = Number(amount);
    if (isNaN(num)) return amount ?? "-";
    return `₹${num.toLocaleString("en-IN")}`;
  };

  const formatDate = (iso) => {
    try {
      const d = new Date(iso);
      return d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
    } catch {
      return iso;
    }
  };

  // small card component
  const StatCard = ({ title, value, icon, accent }) => (
    <div className="bg-white rounded-2xl shadow-md p-4 flex items-center gap-4 border border-gray-100">
      <div className={`p-3 rounded-lg text-white ${accent}`}>
        {icon}
      </div>
      <div>
        <div className="text-sm text-gray-500">{title}</div>
        <div className="text-xl font-semibold text-gray-900 mt-1">{value}</div>
      </div>
    </div>
  );

  return (
    <AdminLayout>
      <div className="min-h-screen px-6 pb-12 pt-10 text-[#111827]">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-500 mt-1">At-a-glance overview of Velora operations.</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchAll()}
              className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-2 rounded-md shadow-sm hover:shadow-md transition text-sm"
              title="Refresh dashboard"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <button
              onClick={() => setFiltersOpen((s) => !s)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition ${
                (customerFilter || sellerFilter || statusFilter) ? "bg-[#6C63FF] text-white" : "bg-white border border-gray-200 text-gray-700"
              }`}
            >
              <Filter size={16} />
              Filters
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Orders"
            value={totalOrders}
            icon={<ShoppingCart size={20} />}
            accent="bg-[#6C63FF]"
          />
          <StatCard
            title="Total Revenue"
            value={formatCurrency(totalRevenue)}
            icon={<DollarSign size={20} />}
            accent="bg-[#10B981]" /* green accent */
          />
          <StatCard
            title="Total Users"
            value={totalUsers}
            icon={<Users size={20} />}
            accent="bg-[#4ADE80]" /* teal-ish */
          />
          <StatCard
            title="Total Categories"
            value={totalCategories}
            icon={<Tag size={20} />}
            accent="bg-[#F59E0B]" /* amber */
          />
        </div>

        {/* Recent orders table */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">Recent Orders</h2>
              <p className="text-sm text-gray-500">Latest orders placed on Velora (showing top 5)</p>
            </div>
            <div className="text-sm text-gray-500">
              Showing <span className="font-medium">{recentToShow.length}</span> of <span className="font-medium">{filteredOrders.length}</span> (filtered)
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Order ID</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Seller</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {loading ? (
                  <tr><td colSpan={7} className="p-6 text-center text-gray-500 animate-pulse">Loading recent orders...</td></tr>
                ) : recentToShow.length === 0 ? (
                  <tr><td colSpan={7} className="p-6 text-center text-gray-500">No recent orders found.</td></tr>
                ) : (
                  recentToShow.map((o) => (
                    <tr key={o.orderId} className="hover:bg-[#F9FAFB] transition">
                      <td className="px-4 py-3 text-sm text-gray-700">#{o.orderId}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-800">{o.customerName || o.user?.fullName || "Unknown"}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{getSellerNames(o)}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{formatCurrency(o.totalAmount)}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{formatDate(o.orderDate)}</td>
                      <td className="px-4 py-3 text-center">{(o.status || "Pending").toLowerCase() === "paid"
                        ? <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">Paid</span>
                        : <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">Pending</span>
                      }</td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => setSelectedOrder(o)}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#6C63FF] text-white text-sm hover:bg-[#5a54e0] transition"
                        >
                          <Eye size={14} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===== RIGHT-SIDED FILTER PANEL (collapsible & sticky) ===== */}
        {filtersOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={() => setFiltersOpen(false)}
          />
        )}

        <aside
          className={`fixed top-28 right-6 z-50 w-[320px] max-h-[70vh] overflow-auto bg-white rounded-xl shadow-lg border border-gray-200 p-4 transition-transform duration-300 ${filtersOpen ? "translate-x-0" : "translate-x-[420px]"} hidden lg:block`}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Filters</h3>
            <button onClick={() => setFiltersOpen(false)} className="text-gray-500 hover:text-gray-800"><X size={18} /></button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600">Customer Name</label>
              <input
                value={customerFilter}
                onChange={(e) => setCustomerFilter(e.target.value)}
                placeholder="Type customer name"
                className="mt-2 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Seller Name</label>
              <input
                value={sellerFilter}
                onChange={(e) => setSellerFilter(e.target.value)}
                placeholder="Type seller name"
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
                <option value="Paid">Paid</option>
              </select>
            </div>

            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={() => { /* filters are client-side; re-render happens automatically */ setFiltersOpen(false); }}
                className="flex-1 px-3 py-2 rounded-md bg-[#6C63FF] text-white hover:bg-[#5a54e0] transition"
              >
                Apply
              </button>
              <button
                onClick={() => { setCustomerFilter(""); setSellerFilter(""); setStatusFilter(""); }}
                className="px-3 py-2 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
              >
                Clear
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile filter toggle */}
        <div className="fixed bottom-4 right-4 z-50 lg:hidden">
          <button
            onClick={() => setFiltersOpen((s) => !s)}
            className={`flex items-center gap-2 px-3 py-2 rounded-full shadow-md text-sm ${(customerFilter || sellerFilter || statusFilter) ? "bg-[#6C63FF] text-white" : "bg-white border border-gray-200 text-gray-700"}`}
            title="Toggle Filters"
          >
            <Filter size={16} />
            Filters
          </button>
        </div>

        {/* ===== Selected order modal ===== */}
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={() => setSelectedOrder(null)} />
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 z-50 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">Order #{selectedOrder.orderId}</h2>
                  <p className="text-sm text-gray-500 mt-1">{selectedOrder.customerName || "Unknown"} • {formatDate(selectedOrder.orderDate)}</p>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="text-gray-500 hover:text-gray-800"><X size={20} /></button>
              </div>

              <div className="mt-4 border-t border-gray-100 pt-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Status</span>
                    <div>{(selectedOrder.status || "Pending").toLowerCase() === "paid" ? <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">Paid</span> : <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">Pending</span>}</div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700">Items</h3>
                    <div className="mt-2 space-y-2">
                      {selectedOrder.items && selectedOrder.items.length > 0 ? (
                        selectedOrder.items.map((it, idx) => (
                          <div key={idx} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md">
                            <div className="text-sm text-gray-800">{it.productName}</div>
                            <div className="text-sm text-gray-600">Qty: {it.quantity}</div>
                            <div className="text-sm text-gray-700">{formatCurrency(it.price)}</div>
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-gray-500">No items found.</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="text-sm text-gray-600">Total</div>
                    <div className="text-lg font-semibold">{formatCurrency(selectedOrder.totalAmount)}</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button onClick={() => setSelectedOrder(null)} className="px-4 py-2 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition">Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
