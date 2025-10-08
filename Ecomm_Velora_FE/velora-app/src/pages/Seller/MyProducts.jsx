import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";

function MyProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyProducts = async () => {
      try {
        const res = await api.get("/Product/seller");

        // ✅ FIX: Default all products to active if isActive is missing
        setProducts(
          (res.data || []).map((p) => ({
            ...p,
            isActive: p.isActive !== undefined ? p.isActive : true,
          }))
        );
      } catch (err) {
        console.error("Error fetching products:", err);
        toast.error("Failed to load your products");
      } finally {
        setLoading(false);
      }
    };
    fetchMyProducts();
  }, []);

  // ✅ Delete product (Soft delete)
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await api.delete(`/Product/${id}`);
      toast.success("Product deleted successfully");
      setProducts((prev) =>
        prev.map((p) =>
          p.productId === id ? { ...p, isActive: false } : p
        )
      );
    } catch {
      toast.error("Failed to delete product");
    }
  };

  // ✅ Restore product
  const handleRestore = async (id) => {
    try {
      await api.put(`/Product/restore/${id}`);
      toast.success("Product restored successfully");
      setProducts((prev) =>
        prev.map((p) =>
          p.productId === id ? { ...p, isActive: true } : p
        )
      );
    } catch (err) {
      const msg =
        err.response?.data?.message || "Failed to restore product";
      toast.error(msg);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <p className="text-gray-500 text-lg animate-pulse">
          Loading your products...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-16 px-6 sm:px-10">
      {/* ===== HEADER ===== */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">
          My Products
        </h1>
        <button
          onClick={() => navigate("/seller/product")}
          className="px-6 py-2 rounded-lg bg-[#60CCF8] text-white font-semibold shadow-md hover:bg-black hover:text-[#60CCF8] transition"
        >
          + Add Product
        </button>
      </div>

      {/* ===== PRODUCT GRID ===== */}
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20">
          <p className="text-gray-500 mb-4 text-lg">
            You haven't added any products yet 😔
          </p>
          <button
            onClick={() => navigate("/seller/product")}
            className="px-6 py-2 rounded-lg bg-[#60CCF8] text-white font-semibold shadow-md hover:bg-black hover:text-[#60CCF8] transition"
          >
            + Add Your First Product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.productId}
              className={`bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-[0_0_20px_#60CCF8] transition-all duration-300 transform hover:-translate-y-1 ${
                !product.isActive ? "opacity-60" : ""
              }`}
            >
              {/* IMAGE */}
              <div className="h-56 bg-gray-100 flex items-center justify-center overflow-hidden relative">
                {!product.isActive && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    Deleted
                  </span>
                )}
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="object-contain h-full w-full"
                  />
                ) : (
                  <p className="text-gray-400 text-sm">No Image Available</p>
                )}
              </div>

              {/* DETAILS */}
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-gray-800 truncate">
                  {product.name}
                </h3>
                <p className="text-[#60CCF8] font-bold mt-2 text-lg">
                  ₹{product.price.toLocaleString()}
                </p>

                {/* ACTION BUTTONS */}
                <div className="flex justify-center gap-3 mt-4">
                  {product.isActive ? (
                    <>
                      <button
                        onClick={() =>
                          navigate(`/seller/product/${product.productId}`)
                        }
                        className="px-3 py-1 text-sm font-medium bg-[#60CCF8] text-white rounded-md hover:bg-black hover:text-[#60CCF8] transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product.productId)}
                        className="px-3 py-1 text-sm font-medium border border-[#FF6B6B] text-[#FF6B6B] rounded-md hover:bg-[#FF6B6B] hover:text-white transition"
                      >
                        Delete
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleRestore(product.productId)}
                      className="px-3 py-1 text-sm font-medium bg-green-500 text-white rounded-md hover:bg-green-600 transition"
                    >
                      Restore
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyProducts;

