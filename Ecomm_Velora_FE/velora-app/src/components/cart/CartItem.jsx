import { useState } from "react";
import { toast } from "react-toastify";
import cartApi from "../../api/cartApi";
import { useCart } from "../../hooks/useCart";
function CartItem({ item, onQuantityChange, onRemove }) {
  const increaseQty = () => {
    if (item.quantity < item.availableStock) {
      onQuantityChange(item.cartItemId, item.quantity + 1, item.productId);
    } else {
      alert(`Only ${item.availableStock} items available in stock.`);
    }
  };

  const decreaseQty = () => {
    const newQty = item.quantity - 1;
    onQuantityChange(item.cartItemId, newQty, item.productId); //  0 will auto-remove
  };

  return (
    <div className="flex items-center bg-white rounded-xl shadow-sm p-4 justify-between hover:shadow-md transition">
      {/* Product Image (Placeholder for now) */}
      <div className="w-24 h-24 rounded-lg flex-shrink-0 overflow-hidden bg-gray-100">
  <img
    src={`http://localhost:5149${item.productImage}`}
    alt={item.productName}
    className="w-full h-full object-cover"
    onError={(e) => (e.target.src = "/fallback.jpg")} // optional fallback
  />
</div>


      {/* Product Info */}
      <div className="flex-1 px-6">
        <h3 className="font-semibold text-gray-800">{item.productName}</h3>
        <p className="text-[#ff823a] font-bold">₹{item.price}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={decreaseQty}
          className="px-3 py-1 text-lg font-bold border rounded hover:bg-gray-200"
        >
          -
        </button>
        <span className="px-3">{item.quantity}</span>
        <button
          onClick={increaseQty}
          className="px-3 py-1 text-lg font-bold border rounded hover:bg-gray-200"
        >
          +
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.cartItemId)}
        className="ml-4 text-sm text-red-500 hover:underline"
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;
