import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";

function FilterSidebar({ onApplyFilters }) {
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    category: "",
    minPrice: 0,
    maxPrice: 100000,
    inStockOnly: false,
  });
  const [isApplying, setIsApplying] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  //  Fetch categories from backend
  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await api.get("/Category");
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    }
    fetchCategories();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleApply = () => {
    setIsApplying(true);
    onApplyFilters(filters);
    toast.success("Filters applied!");
    setTimeout(() => setIsApplying(false), 600);
  };

  const handleClear = () => {
    setIsClearing(true);
    setFilters({
      category: "",
      minPrice: 0,
      maxPrice: 100000,
      inStockOnly: false,
    });
    onApplyFilters({
      category: "",
      minPrice: 0,
      maxPrice: 100000,
      inStockOnly: false,
    });
    toast.info("Filters cleared");
    setTimeout(() => setIsClearing(false), 600);
  };

  return (
    <div className="space-y-6 text-gray-800 font-medium">
      {/* Category Filter */}
      <div>
        <label className="block mb-2 text-sm font-semibold">Category</label>
        <select
          name="category"
          value={filters.category}
          onChange={handleInputChange}
          className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#ff823a] outline-none"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.categoryId} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <label className="block mb-2 text-sm font-semibold">
          Price Range (₹{filters.minPrice} - ₹{filters.maxPrice})
        </label>

        <div className="flex items-center space-x-2">
          <input
            type="range"
            name="minPrice"
            min="0"
            max="100000"
            step="500"
            value={filters.minPrice}
            onChange={handleInputChange}
            className="w-full accent-[#ff823a]"
          />
          <input
            type="range"
            name="maxPrice"
            min="0"
            max="100000"
            step="500"
            value={filters.maxPrice}
            onChange={handleInputChange}
            className="w-full accent-[#ff823a]"
          />
        </div>
      </div>

      {/* In Stock Checkbox */}
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="inStockOnly"
          name="inStockOnly"
          checked={filters.inStockOnly}
          onChange={handleInputChange}
          className="accent-[#ff823a] w-4 h-4"
        />
        <label htmlFor="inStockOnly" className="text-sm font-semibold">
          In Stock Only
        </label>
      </div>

      {/* Buttons */}
      <div className="flex flex-col space-y-3 pt-4">
        <button
          onClick={handleApply}
          className={`w-full py-2 rounded-lg text-white font-semibold transition ${
            isApplying
              ? "bg-[#ff823a]"
              : "bg-black hover:bg-[#ff823a] hover:text-white"
          }`}
        >
          Apply Filters
        </button>

        <button
          onClick={handleClear}
          className={`w-full py-2 rounded-lg text-white font-semibold transition ${
            isClearing
              ? "bg-[#ff823a]"
              : "bg-black hover:bg-[#ff823a] hover:text-white"
          }`}
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}

export default FilterSidebar;
