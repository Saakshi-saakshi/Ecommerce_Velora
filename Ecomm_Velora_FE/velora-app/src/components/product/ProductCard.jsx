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
