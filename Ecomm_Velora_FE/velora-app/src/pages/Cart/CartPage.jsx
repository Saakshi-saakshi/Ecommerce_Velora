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
      window.dispatchEvent(new Event("cartUpdated")); //  keeps Header in sync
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
    await refreshCartCount(); //  Ensures checkout loads proper data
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
