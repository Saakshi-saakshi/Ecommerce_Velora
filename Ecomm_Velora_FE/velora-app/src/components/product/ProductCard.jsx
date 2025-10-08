
// import { useState } from "react";

// function ProductCard({ product, showDetails = false, onAddToCart }) {
//   const [quantity, setQuantity] = useState(0);

//   const handleIncrease = () => setQuantity((prev) => prev + 1);
//   const handleDecrease = () => setQuantity((prev) => (prev > 0 ? prev - 1 : 0));

//   const handleAddToCart = () => {
//     if (quantity === 0) return;
//     if (onAddToCart) onAddToCart(product.productId, quantity);
//   };

//   return (
//     <div
//       className="
//         bg-white border border-gray-200 rounded-2xl shadow-md 
//         hover:shadow-lg hover:scale-[1.02] transition-transform cursor-pointer 
//         p-4 flex flex-col
//       "
//     >
//       {/* Image */}
//       <div className="w-full h-64 flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden">
//         {product.imageUrl ? (
//           <img
//             src={product.imageUrl}
//             alt={product.name}
//             className="w-full h-full object-contain"
//           />
//         ) : (
//           <div className="text-gray-500 text-sm">No Image</div>
//         )}
//       </div>

//       {/* Content */}
//       <div className="mt-3 flex flex-col flex-grow">
//         <h3 className="text-lg font-semibold truncate">{product.name}</h3>
//         <p className="text-[#ff823a] font-bold mt-1">₹{product.price}</p>

//         {showDetails && (
//           <>
//             {/* Description (2-line clamp) */}
//             {product.description && (
//               <p className="text-gray-600 text-sm mt-1 line-clamp-2">
//                 {product.description}
//               </p>
//             )}

//             {/* Seller */}
//             {product.sellerName && (
//               <p className="text-gray-500 text-sm mt-1">
//                 Sold by <span className="font-medium">{product.sellerName}</span>
//               </p>
//             )}

//             {/* Quantity + Add to Cart */}
//             <div className="mt-3 flex items-center justify-between">
//               <div className="flex items-center space-x-2">
//                 <button
//                   onClick={handleDecrease}
//                   className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
//                 >
//                   -
//                 </button>
//                 <span className="w-6 text-center">{quantity}</span>
//                 <button
//                   onClick={handleIncrease}
//                   className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
//                 >
//                   +
//                 </button>
//               </div>

//               <button
//                 onClick={handleAddToCart}
//                 className={`px-4 py-2 rounded-lg text-white transition 
//                   ${quantity > 0 ? "bg-[#ff823a] hover:bg-orange-600" : "bg-black hover:bg-gray-800"}
//                 `}
//               >
//                 Add to Cart
//               </button>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ProductCard;

import { useState } from "react";
import { toast } from "react-toastify";
import api from "../../api/axiosInstance";

function ProductCard({ product }) {
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async () => {
    if (product.isOutOfStock) return;

    try {
      setLoading(true);
      await api.post("/Cart/add", {
        productId: product.productId,
        quantity: 1,
      });
      toast.success("Product added to cart!");
      setAdded(true);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Failed to add to cart. Please login first.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="bg-white shadow-md rounded-lg overflow-hidden relative transition hover:shadow-lg hover:scale-[1.02]"
      style={{ width: "250px", margin: "10px" }}
    >
      {/* 🔴 Out of Stock badge */}
      {product.isOutOfStock && (
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
          Out of Stock
        </span>
      )}

      {/* Product image */}
      {product.imageUrl ? (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-64 object-contain bg-gray-50"
        />
      ) : (
        <div className="w-full h-64 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
          No Image
        </div>
      )}

      {/* Product details */}
      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold truncate">{product.name}</h3>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
          {product.description}
        </p>
        <p className="text-[#ff823a] font-bold mt-2">₹{product.price}</p>
        {product.sellerName && (
          <p className="text-gray-500 text-xs mt-1">
            Sold by: {product.sellerName}
          </p>
        )}

        {/* Add to Cart button */}
        <button
          onClick={handleAddToCart}
          disabled={product.isOutOfStock || loading}
          className={`w-full mt-3 py-2 rounded-lg text-white font-medium transition ${
            added
              ? "bg-[#ff823a] hover:bg-orange-600"
              : "bg-black hover:bg-[#ff823a]"
          } disabled:opacity-50`}
        >
          {product.isOutOfStock
            ? "Out of Stock"
            : loading
            ? "Adding..."
            : added
            ? "Added"
            : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
