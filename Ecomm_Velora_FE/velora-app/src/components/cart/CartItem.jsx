// import api from "../../api/axiosInstance";

// function CartItem({ item, onUpdate, onRemove }) {
//   const handleQuantityChange = async (e) => {
//     const newQty = parseInt(e.target.value, 10);
//     if (newQty > 0) {
//       try {
//         await api.put(`/Cart/update/${item.cartItemId}`, {
//           productId: item.productId,
//           quantity: newQty,
//         });
//         onUpdate(); // refresh cart
//       } catch (err) {
//         alert("Error updating quantity");
//       }
//     }
//   };

//   const handleRemove = async () => {
//     try {
//       await api.delete(`/Cart/remove/${item.cartItemId}`);
//       onRemove(); // refresh cart
//     } catch (err) {
//       alert("Error removing item");
//     }
//   };

//   return (
//     <div style={{ border: "1px solid #ddd", padding: "12px", margin: "10px" }}>
//       <h4>{item.productName}</h4>
//       <p>Price: ₹{item.price}</p>
//       <label>
//         Qty:
//         <input
//           type="number"
//           min="1"
//           value={item.quantity}
//           onChange={handleQuantityChange}
//         />
//       </label>
//       <button onClick={handleRemove}>Remove</button>
//     </div>
//   );
// }

// export default CartItem;

// src/components/cart/CartItem.jsx
// import { useState } from "react";
// import { toast } from "react-toastify";
// import cartApi from "../../api/cartApi";

// function CartItem({ item, onQuantityChange, onRemove }) {
//   const [updating, setUpdating] = useState(false);

//   const handleIncrease = async () => {
//     if (item.quantity + 1 > item.availableStock) {
//       toast.warning(`Only ${item.availableStock} items available`);
//       return;
//     }

//     setUpdating(true);
//     try {
//       await cartApi.updateCartItem(item.cartItemId, item.productId, item.quantity + 1);
//       onQuantityChange(item.cartItemId, item.quantity + 1);
//     } catch (err) {
//       toast.error("Failed to update cart item");
//     } finally {
//       setUpdating(false);
//     }
//   };

//   const handleDecrease = async () => {
//     if (item.quantity === 1) return;
//     setUpdating(true);
//     try {
//       await cartApi.updateCartItem(item.cartItemId, item.productId, item.quantity - 1);
//       onQuantityChange(item.cartItemId, item.quantity - 1);
//     } catch (err) {
//       toast.error("Failed to update cart item");
//     } finally {
//       setUpdating(false);
//     }
//   };

//   const handleRemove = async () => {
//     try {
//       await cartApi.removeItem(item.cartItemId);
//       onRemove(item.cartItemId);
//       toast.info("Item removed from cart");
//     } catch {
//       toast.error("Failed to remove item");
//     }
//   };

//   return (
//     <div className="flex items-center justify-between bg-white shadow-sm p-4 rounded-lg mb-3">
//       <div>
//         <h3 className="font-semibold text-lg">{item.productName}</h3>
//         <p className="text-gray-500">₹{item.price}</p>
//       </div>

//       <div className="flex items-center gap-4">
//         <div className="flex items-center border rounded-lg">
//           <button
//             onClick={handleDecrease}
//             disabled={updating || item.quantity <= 1}
//             className="px-3 py-1 text-lg font-bold hover:bg-gray-200 disabled:opacity-50"
//           >
//             -
//           </button>
//           <span className="px-4 py-1">{item.quantity}</span>
//           <button
//             onClick={handleIncrease}
//             disabled={updating}
//             className="px-3 py-1 text-lg font-bold hover:bg-gray-200 disabled:opacity-50"
//           >
//             +
//           </button>
//         </div>
//         <p className="font-semibold">₹{item.price * item.quantity}</p>
//         <button
//           onClick={handleRemove}
//           className="text-red-500 hover:text-red-700 transition"
//         >
//           Remove
//         </button>
//       </div>
//     </div>
//   );
// }

// export default CartItem;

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
    onQuantityChange(item.cartItemId, newQty, item.productId); // ✅ 0 will auto-remove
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
