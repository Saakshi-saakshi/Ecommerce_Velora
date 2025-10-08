import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch seller data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productRes, orderRes] = await Promise.all([
          api.get("/Product/seller"),
          api.get("/Order/my-seller"),
        ]);
        setProducts(productRes.data || []);
        setOrders(orderRes.data || []);
      } catch (err) {
        console.error("Error loading dashboard:", err);
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#0a0015]">
        <p className="text-purple-300 text-lg animate-pulse">Loading dashboard...</p>
      </div>
    );
  }

  // ✅ Calculate total revenue only from PAID orders
  const totalRevenue = orders
    .filter((order) => order.status?.toLowerCase() === "paid")
    .reduce((sum, order) => sum + (order.totalAmount || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#090013] via-[#110020] to-[#18002a] text-gray-200 pt-28 pb-16 px-6 sm:px-10">
      <h1 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-violet-400 via-pink-500 to-purple-600 text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(200,0,255,0.6)]">
        Seller Dashboard
      </h1>

      {/* ===== STATS OVERVIEW ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
        <div className="bg-black rounded-2xl p-6 shadow-[0_0_20px_rgba(138,43,226,0.4)] hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition">
          <h3 className="text-sm uppercase tracking-wider text-gray-400">Total Products</h3>
          <p className="text-4xl font-bold text-violet-400 mt-2">{products.length}</p>
        </div>

        <div className="bg-black rounded-2xl p-6 shadow-[0_0_20px_rgba(138,43,226,0.4)] hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition">
          <h3 className="text-sm uppercase tracking-wider text-gray-400">Total Orders</h3>
          <p className="text-4xl font-bold text-pink-400 mt-2">{orders.length}</p>
        </div>

        <div className="bg-black rounded-2xl p-6 shadow-[0_0_20px_rgba(138,43,226,0.4)] hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition">
          <h3 className="text-sm uppercase tracking-wider text-gray-400">Total Revenue (Paid Only)</h3>
          <p className="text-4xl font-bold text-purple-400 mt-2">
            ₹{totalRevenue.toLocaleString()}
          </p>
        </div>
      </div>

      {/* ===== ACTION BUTTONS ===== */}
      <div className="flex flex-wrap gap-6 justify-center mb-14">
        <button
          onClick={() => navigate("/seller/my-products")} // ✅ fixed redirection
          className="px-6 py-3 rounded-lg font-semibold bg-black text-white hover:text-black hover:bg-gradient-to-r hover:from-violet-500 hover:to-pink-500 transition-all shadow-[0_0_15px_rgba(255,0,255,0.3)] hover:shadow-[0_0_25px_rgba(255,0,255,0.6)]"
        >
          + Add New Product
        </button>

        <button
          onClick={() => navigate("/seller/orders")}
          className="px-6 py-3 rounded-lg font-semibold bg-black text-white hover:text-black hover:bg-gradient-to-r hover:from-violet-500 hover:to-pink-500 transition-all shadow-[0_0_15px_rgba(255,0,255,0.3)] hover:shadow-[0_0_25px_rgba(255,0,255,0.6)]"
        >
          View Orders
        </button>
      </div>

      {/* ===== PRODUCT PREVIEW TABLE ===== */}
      <div className="bg-black/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_0_25px_rgba(147,51,234,0.4)]">
        <h2 className="text-2xl font-semibold mb-6 text-violet-400">Your Products</h2>

        {products.length === 0 ? (
          <p className="text-gray-400 italic text-center py-6">No products yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border-separate border-spacing-y-2">
              <thead>
                <tr className="text-gray-300 text-left">
                  <th className="px-4 py-2">Image</th>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Category</th>
                  <th className="px-4 py-2">Price</th>
                  <th className="px-4 py-2">Stock</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr
                    key={p.productId}
                    className="hover:bg-[#1a002a] transition text-gray-100 rounded-lg"
                  >
                    <td className="px-4 py-2">
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        className="w-14 h-14 object-contain rounded-md border border-violet-700"
                      />
                    </td>
                    <td className="px-4 py-2 font-medium">{p.name}</td>
                    <td className="px-4 py-2 text-gray-400">{p.categoryName}</td>
                    <td className="px-4 py-2 text-pink-400 font-semibold">₹{p.price}</td>
                    <td className="px-4 py-2 text-gray-300">{p.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
