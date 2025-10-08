import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";

function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // if id exists → edit mode
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryId: "",
  });
  const [categories, setCategories] = useState([]);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const isEditMode = Boolean(id);

  // ✅ Fetch categories
  useEffect(() => {
    api
      .get("/Category")
      .then((res) => setCategories(res.data))
      .catch(() => toast.error("Failed to load categories"));
  }, []);

  // ✅ Load existing product for edit mode
  useEffect(() => {
    if (isEditMode) {
      api
        .get(`/Product/${id}`)
        .then((res) => {
          const p = res.data;
          setForm({
            name: p.name,
            description: p.description,
            price: p.price,
            stock: p.stock,
            categoryId: p.categoryId,
          });
          setImagePreview(p.imageUrl);
        })
        .catch(() => toast.error("Failed to load product details"));
    }
  }, [id, isEditMode]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle image change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // ✅ Submit form (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEditMode) {
        // --- UPDATE product with or without image ---
        const formData = new FormData();
        formData.append("Description", form.description);
        formData.append("Price", form.price);
        formData.append("Stock", form.stock);
        // ✅ Optional: Include CategoryId if backend ignores, no problem
        formData.append("CategoryId", form.categoryId || 0);
        // ✅ Append file only if user selected one
        if (image) formData.append("file", image);
        else {
          // send an empty Blob to satisfy backend if file check is strict
          formData.append("file", new Blob(), "empty.jpg");
        }

        await api.put(`/Product/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        toast.success("Product updated successfully!");
      } else {
        // --- ADD product + image ---
        const formData = new FormData();
        formData.append("Name", form.name);
        formData.append("Description", form.description);
        formData.append("Price", form.price);
        formData.append("Stock", form.stock);
        formData.append("CategoryId", form.categoryId);
        if (image) formData.append("file", image);

        await api.post("/Product", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        toast.success("Product added successfully!");
      }

      navigate("/seller/my-products");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.Message ||
        "Operation failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete product
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await api.delete(`/Product/${id}`);
      toast.info("Product deleted successfully");
      navigate("/seller/my-products");
    } catch {
      toast.error("Failed to delete product");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-start pt-28 pb-12 px-6 font-poppins">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
        {isEditMode ? "Edit Product" : "Add New Product"}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 rounded-2xl p-8 w-full max-w-5xl shadow-[0_0_10px_rgba(0,0,0,0.05)] hover:shadow-[0_0_20px_#60CCF8] transition-all duration-300"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LEFT SECTION - IMAGE */}
          <div className="flex flex-col items-center space-y-4">
            <div className="w-64 h-64 border-2 border-dotted border-[#60CCF8] rounded-xl flex items-center justify-center bg-gray-100 hover:shadow-[0_0_20px_#60CCF8] transition-all">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
              ) : (
                <span className="text-gray-400">No image selected</span>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full text-sm text-gray-800 border border-gray-300 rounded-md px-3 py-2 bg-white cursor-pointer hover:border-[#60CCF8] transition"
            />
          </div>

          {/* RIGHT SECTION - DETAILS */}
          <div className="space-y-4">
            {!isEditMode && (
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-800">
                  Product Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black focus:outline-none focus:border-[#60CCF8] focus:shadow-[0_0_10px_#60CCF8]"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-800">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black focus:outline-none focus:border-[#60CCF8] focus:shadow-[0_0_10px_#60CCF8]"
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-800">
                  Price (₹)
                </label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black focus:outline-none focus:border-[#60CCF8] focus:shadow-[0_0_10px_#60CCF8]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-800">
                  Stock
                </label>
                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black focus:outline-none focus:border-[#60CCF8] focus:shadow-[0_0_10px_#60CCF8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-800">
                Category
              </label>
              <select
                name="categoryId"
                value={form.categoryId}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black focus:outline-none focus:border-[#60CCF8] focus:shadow-[0_0_10px_#60CCF8]"
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.categoryId} value={cat.categoryId}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-center sm:justify-end items-center gap-4 mt-10">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 rounded-md font-semibold bg-[#60CCF8] text-black hover:bg-black hover:text-[#60CCF8] transition disabled:opacity-50"
          >
            {loading
              ? "Saving..."
              : isEditMode
              ? "Update Product"
              : "Add Product"}
          </button>

          {isEditMode && (
            <button
              type="button"
              onClick={handleDelete}
              className="px-6 py-2 rounded-md font-semibold border border-[#FF6B6B] text-[#FF6B6B] hover:bg-[#FF6B6B] hover:text-white transition"
            >
              Delete
            </button>
          )}

          <button
            type="button"
            onClick={() => navigate("/seller/my-products")}
            className="px-6 py-2 rounded-md font-semibold border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
