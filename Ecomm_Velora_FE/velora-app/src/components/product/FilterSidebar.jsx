// import { useEffect, useState } from "react";
// import { getAllCategories } from "../../api/categoryApi";

// function FilterSidebar({ onApplyFilters }) {
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState("");
//   const [minPrice, setMinPrice] = useState(0);
//   const [maxPrice, setMaxPrice] = useState(5000);
//   const [inStockOnly, setInStockOnly] = useState(false);
//   const [applyClicked, setApplyClicked] = useState(false);

//   useEffect(() => {
//     async function fetchCategories() {
//       try {
//         const res = await getAllCategories();
//         setCategories(res);
//       } catch (err) {
//         console.error("Failed to fetch categories:", err);
//       }
//     }
//     fetchCategories();
//   }, []);

//   const handleApply = () => {
//     setApplyClicked(true);
//     onApplyFilters({
//       category: selectedCategory,
//       minPrice,
//       maxPrice,
//       inStockOnly,
//     });
//   };

//   const handleClear = () => {
//     setSelectedCategory("");
//     setMinPrice(0);
//     setMaxPrice(5000);
//     setInStockOnly(false);
//     setApplyClicked(false);
//     onApplyFilters({
//       category: "",
//       minPrice: 0,
//       maxPrice: 5000,
//       inStockOnly: false,
//     });
//   };

//   return (
//     <aside className="w-full md:w-64 bg-white rounded-lg shadow-md p-5 h-fit sticky top-24">
//       <h2 className="text-xl font-semibold mb-4 text-gray-700">Filters</h2>

//       {/* Category Filter */}
//       <div className="mb-5">
//         <label className="block font-medium mb-2 text-gray-600">Category</label>
//         <select
//           value={selectedCategory}
//           onChange={(e) => setSelectedCategory(e.target.value)}
//           className="w-full border rounded-lg px-3 py-2"
//         >
//           <option value="">All Categories</option>
//           {categories.map((cat) => (
//             <option key={cat.categoryId} value={cat.name}>
//               {cat.name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Price Range Filter */}
//       <div className="mb-5">
//         <label className="block font-medium mb-2 text-gray-600">Price Range</label>
//         <div className="flex items-center justify-between text-sm mb-2">
//           <span>₹{minPrice}</span>
//           <span>₹{maxPrice}</span>
//         </div>
//         <input
//           type="range"
//           min="0"
//           max="10000"
//           step="100"
//           value={minPrice}
//           onChange={(e) => setMinPrice(Number(e.target.value))}
//           className="w-full accent-[#ff823a]"
//         />
//         <input
//           type="range"
//           min="0"
//           max="10000"
//           step="100"
//           value={maxPrice}
//           onChange={(e) => setMaxPrice(Number(e.target.value))}
//           className="w-full accent-[#ff823a] mt-1"
//         />
//       </div>

//       {/* In Stock Only */}
//       <div className="mb-5 flex items-center space-x-2">
//         <input
//           type="checkbox"
//           id="inStock"
//           checked={inStockOnly}
//           onChange={(e) => setInStockOnly(e.target.checked)}
//           className="accent-[#ff823a]"
//         />
//         <label htmlFor="inStock" className="text-gray-600 font-medium">
//           In Stock Only
//         </label>
//       </div>

//       {/* Buttons */}
//       <div className="flex flex-col gap-3 mt-6">
//         <button
//           onClick={handleApply}
//           className={`w-full py-2 rounded-lg text-white transition ${
//             applyClicked ? "bg-[#ff823a] hover:bg-orange-600" : "bg-black hover:bg-gray-800"
//           }`}
//         >
//           Apply Filters
//         </button>

//         <button
//           onClick={handleClear}
//           className={`w-full py-2 rounded-lg border transition ${
//             applyClicked ? "border-[#ff823a] text-[#ff823a]" : "border-gray-400 text-gray-600"
//           } hover:bg-gray-50`}
//         >
//           Clear Filters
//         </button>
//       </div>
//     </aside>
//   );
// }

// export default FilterSidebar;

// import { useEffect, useState } from "react";
// import { getAllCategories } from "../../api/categoryApi";
// import { useNavigate } from "react-router-dom";

// function FilterSidebar() {
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState("");
//   const [minPrice, setMinPrice] = useState(0);
//   const [maxPrice, setMaxPrice] = useState(5000);
//   const [inStockOnly, setInStockOnly] = useState(false);

//   const navigate = useNavigate();

//   useEffect(() => {
//     async function fetchCategories() {
//       try {
//         const res = await getAllCategories();
//         setCategories(res);
//       } catch (err) {
//         console.error("Failed to fetch categories:", err);
//       }
//     }
//     fetchCategories();
//   }, []);

//   const handleApply = () => {
//     const query = new URLSearchParams();

//     if (selectedCategory) query.append("category", selectedCategory);
//     if (minPrice > 0) query.append("min", minPrice);
//     if (maxPrice < 10000) query.append("max", maxPrice);
//     if (inStockOnly) query.append("inStockOnly", "true");

//     navigate(`/products?${query.toString()}`);
//   };

//   const handleClear = () => {
//     setSelectedCategory("");
//     setMinPrice(0);
//     setMaxPrice(5000);
//     setInStockOnly(false);

//     navigate("/products");
//   };

//   return (
//     <aside className="w-full md:w-64 bg-white rounded-lg shadow-md p-5 h-fit sticky top-24">
//       <h2 className="text-xl font-semibold mb-4 text-gray-700">Filters</h2>

//       {/* Category Filter */}
//       <div className="mb-5">
//         <label className="block font-medium mb-2 text-gray-600">Category</label>
//         <select
//           value={selectedCategory}
//           onChange={(e) => setSelectedCategory(e.target.value)}
//           className="w-full border rounded-lg px-3 py-2"
//         >
//           <option value="">All Categories</option>
//           {categories.map((cat) => (
//             <option key={cat.categoryId} value={cat.name}>
//               {cat.name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Price Range Filter */}
//       <div className="mb-5">
//         <label className="block font-medium mb-2 text-gray-600">Price Range</label>
//         <div className="flex items-center justify-between text-sm mb-2">
//           <span>₹{minPrice}</span>
//           <span>₹{maxPrice}</span>
//         </div>
//         <input
//           type="range"
//           min="0"
//           max="10000"
//           step="100"
//           value={minPrice}
//           onChange={(e) => setMinPrice(Number(e.target.value))}
//           className="w-full accent-[#ff823a]"
//         />
//         <input
//           type="range"
//           min="0"
//           max="10000"
//           step="100"
//           value={maxPrice}
//           onChange={(e) => setMaxPrice(Number(e.target.value))}
//           className="w-full accent-[#ff823a] mt-1"
//         />
//       </div>

//       {/* In Stock Only */}
//       <div className="mb-5 flex items-center space-x-2">
//         <input
//           type="checkbox"
//           id="inStock"
//           checked={inStockOnly}
//           onChange={(e) => setInStockOnly(e.target.checked)}
//           className="accent-[#ff823a]"
//         />
//         <label htmlFor="inStock" className="text-gray-600 font-medium">
//           In Stock Only
//         </label>
//       </div>

//       {/* Buttons */}
//       <div className="flex flex-col gap-3 mt-6">
//         <button
//           onClick={handleApply}
//           className="w-full py-2 rounded-lg text-white transition bg-black hover:bg-gray-800"
//         >
//           Apply Filters
//         </button>

//         <button
//           onClick={handleClear}
//           className="w-full py-2 rounded-lg border border-gray-400 text-gray-600 hover:bg-gray-50"
//         >
//           Clear Filters
//         </button>
//       </div>
//     </aside>
//   );
// }

// export default FilterSidebar;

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

  // ✅ Fetch categories from backend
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
