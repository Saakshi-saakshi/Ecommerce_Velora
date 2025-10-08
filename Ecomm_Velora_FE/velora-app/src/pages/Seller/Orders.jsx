import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get("/Order/my-seller");
        setOrders(res.data || []);
      } catch (err) {
        console.error("Error fetching seller orders:", err);
        toast.error("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#0a0015]">
        <p className="text-purple-300 text-lg animate-pulse">
          Loading seller orders...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#090013] via-[#110020] to-[#18002a] text-gray-200 pt-28 pb-16 px-6 sm:px-10">
      <h1 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-violet-400 via-pink-500 to-purple-600 text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(200,0,255,0.6)]">
        Orders Dashboard
      </h1>

      {orders.length === 0 ? (
        <p className="text-gray-400 text-center text-lg italic">
          No orders received yet.
        </p>
      ) : (
        <div className="space-y-10">
          {orders.map((order) => (
            <div
              key={order.orderId}
              className="bg-black/70 rounded-2xl shadow-[0_0_25px_rgba(147,51,234,0.4)] p-6 backdrop-blur-md hover:shadow-[0_0_30px_rgba(255,20,147,0.6)] transition-all"
            >
              {/* ---------- Order Header ---------- */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 border-b border-gray-700 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-violet-400">
                    Order #{order.orderId}
                  </h2>
                  <p className="text-gray-400 text-sm">
                    Placed on:{" "}
                    <span className="text-gray-300">
                      {new Date(order.orderDate).toLocaleString()}
                    </span>
                  </p>
                  {order.customerName && (
                    <p className="text-gray-400 text-sm mt-1">
                      Customer:{" "}
                      <span className="text-pink-400 font-medium">
                        {order.customerName}
                      </span>
                    </p>
                  )}
                </div>

                <div className="mt-3 sm:mt-0">
                  <span
                    className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
                      order.status === "Pending"
                        ? "bg-yellow-500/20 text-yellow-300"
                        : order.status === "Completed"
                        ? "bg-green-500/20 text-green-300"
                        : "bg-gray-600/30 text-gray-300"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              {/* ---------- Order Items ---------- */}
              <div className="space-y-4">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row items-center sm:items-start gap-4 border-b border-gray-700 pb-4 last:border-0"
                  >
                    <img
                      src={item.imageUrl || "/placeholder.png"}
                      alt={item.productName}
                      className="w-24 h-24 object-contain rounded-md border border-violet-800 bg-gray-900"
                    />
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="font-semibold text-gray-100">
                        {item.productName}
                      </h3>
                      <p className="text-sm text-gray-400 mt-1">
                        Quantity:{" "}
                        <span className="font-medium text-gray-200">
                          {item.quantity}
                        </span>
                      </p>
                      <p className="text-[#ff823a] font-semibold mt-1">
                        ₹{item.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* ---------- Order Footer ---------- */}
              <div className="mt-6 flex flex-col sm:flex-row justify-between items-center border-t border-gray-700 pt-4">
                <p className="text-lg font-semibold text-gray-300">
                  Total:{" "}
                  <span className="text-[#ff823a] font-bold">
                    ₹{order.totalAmount.toLocaleString()}
                  </span>
                </p>

                <button
                  onClick={() => toast.info("Feature coming soon!")}
                  className="mt-4 sm:mt-0 px-5 py-2 rounded-md bg-black text-white hover:bg-[#ff823a] transition-all shadow-[0_0_10px_rgba(255,20,147,0.4)] hover:shadow-[0_0_20px_rgba(255,20,147,0.6)]"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
