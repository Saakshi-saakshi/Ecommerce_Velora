import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";
import { Eye, RefreshCw, Filter, X } from "lucide-react";

/**
 * Admin Payment Management
 * - Shows all payments (GET /api/payment/all)
 * - Filters by customer name (/by-customer-name/{name})
 *   and/or seller name (/by-seller-name/{name})
 * - Status filter (Pending / Paid)
 * - Sticky collapsible right filter panel
 * - Combined filters if both names are given
 * - Modal for viewing payment details
 */

export default function PaymentManagement() {
  const [payments, setPayments] = useState([]);
  const [visiblePayments, setVisiblePayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Filters
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [customerFilter, setCustomerFilter] = useState("");
  const [sellerFilter, setSellerFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [filterApplied, setFilterApplied] = useState(false);

  useEffect(() => {
    fetchAllPayments();
  }, []);

  // Fetch all payments
  const fetchAllPayments = async () => {
    try {
      setLoading(true);
      const res = await api.get("/payment/all");
      const data = res.data || [];
      setPayments(data);
      applyStatusFilter(data, statusFilter);
      setFilterApplied(false);
    } catch (err) {
      console.error("Failed to fetch payments:", err);
      toast.error("Failed to load payments");
    } finally {
      setLoading(false);
    }
  };

  // Local status filter
  const applyStatusFilter = (data, status) => {
    if (!status) return setVisiblePayments(data);
    const lower = status.toLowerCase();
    const filtered = data.filter((p) => (p.status || "").toLowerCase() === lower);
    setVisiblePayments(filtered);
  };

  // Filter by customer name
  const fetchByCustomer = async (customerName) => {
    try {
      const res = await api.get(`/payment/by-customer-name/${customerName}`);
      return res.data || [];
    } catch (err) {
      console.error("Failed to fetch by customer name:", err);
      toast.error("Failed to fetch payments for this customer");
      return [];
    }
  };

  // Filter by seller name
  const fetchBySeller = async (sellerName) => {
    try {
      const res = await api.get(`/payment/by-seller-name/${sellerName}`);
      return res.data || [];
    } catch (err) {
      console.error("Failed to fetch by seller name:", err);
      toast.error("Failed to fetch payments for this seller");
      return [];
    }
  };

  // Apply Filters
  const applyFilters = async () => {
    setLoading(true);
    try {
      let results = [];

      // If both filters → combine intersection
      if (customerFilter.trim() && sellerFilter.trim()) {
        const [custRes, sellRes] = await Promise.all([
          fetchByCustomer(customerFilter.trim()),
          fetchBySeller(sellerFilter.trim()),
        ]);
        // intersection (same paymentId)
        const ids = new Set(custRes.map((p) => p.paymentId));
        results = sellRes.filter((p) => ids.has(p.paymentId));
      } else if (customerFilter.trim()) {
        results = await fetchByCustomer(customerFilter.trim());
      } else if (sellerFilter.trim()) {
        results = await fetchBySeller(sellerFilter.trim());
      } else {
        await fetchAllPayments();
        setFilterApplied(true);
        setFiltersOpen(false);
        return;
      }

      setPayments(results);
      applyStatusFilter(results, statusFilter);
      setFilterApplied(true);
      setFiltersOpen(false);
    } catch (err) {
      toast.error("Error applying filters");
    } finally {
      setLoading(false);
    }
  };

  // Clear filters
  const clearFilters = async () => {
    setCustomerFilter("");
    setSellerFilter("");
    setStatusFilter("");
    setFilterApplied(false);
    await fetchAllPayments();
  };

  // Reapply status filter on change
  useEffect(() => {
    applyStatusFilter(payments, statusFilter);
  }, [statusFilter, payments]);

  // Helpers
  const formatCurrency = (amount) => {
    const num = Number(amount);
    return isNaN(num) ? amount : `₹${num.toLocaleString("en-IN")}`;
  };

  const formatDate = (iso) => {
    try {
      const d = new Date(iso);
      return d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
    } catch {
      return iso;
    }
  };

  const statusBadge = (status) => {
    const s = (status || "").toLowerCase();
    if (s === "paid") {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
          Paid
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
        Pending
      </span>
    );
  };

  return (
    <AdminLayout>
      <div className="text-[#1F2937] px-6 pt-8 pb-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold">Payment Management</h1>
            <p className="text-gray-500 text-sm mt-1">
              Manage all transactions on Velora.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchAllPayments()}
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

        {/* Table */}
        <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-gray-200">
          {loading ? (
            <div className="min-h-[220px] flex items-center justify-center">
              <p className="text-gray-500 animate-pulse">Loading payments...</p>
            </div>
          ) : visiblePayments.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No payments found.</div>
          ) : (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                    Payment ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                    Date
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {visiblePayments.map((p) => (
                  <tr key={p.paymentId} className="hover:bg-[#F9FAFB] transition">
                    <td className="px-6 py-4 text-sm text-gray-700">#{p.paymentId}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">
                      {p.customerName || "Unknown"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {formatCurrency(p.amount)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {formatDate(p.paymentDate)}
                    </td>
                    <td className="px-6 py-4 text-center">{statusBadge(p.status)}</td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedPayment(p)}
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

        {/* Filter Panel */}
        {filtersOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={() => setFiltersOpen(false)}
          />
        )}

        <aside
          className={`fixed top-24 right-6 z-50 w-[320px] max-h-[70vh] overflow-auto bg-white rounded-xl shadow-lg border border-gray-200 p-4 transition-transform duration-300 ${
            filtersOpen ? "translate-x-0" : "translate-x-[420px]"
          } hidden lg:block`}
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
                placeholder="Search by customer name"
                className="mt-2 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Seller Name</label>
              <input
                value={sellerFilter}
                onChange={(e) => setSellerFilter(e.target.value)}
                placeholder="Search by seller name"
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

        {/* Modal */}
        {selectedPayment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setSelectedPayment(null)}
            />
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 z-50 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">
                    Payment #{selectedPayment.paymentId}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {selectedPayment.customerName || "Unknown Customer"} •{" "}
                    {formatDate(selectedPayment.paymentDate)}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedPayment(null)}
                  className="text-gray-500 hover:text-gray-800"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-4 border-t border-gray-100 pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Status</span>
                  {statusBadge(selectedPayment.status)}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Order ID</span>
                  <span className="text-sm font-medium">
                    #{selectedPayment.orderId}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Amount</span>
                  <span className="text-lg font-semibold text-gray-900">
                    {formatCurrency(selectedPayment.amount)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedPayment(null)}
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
