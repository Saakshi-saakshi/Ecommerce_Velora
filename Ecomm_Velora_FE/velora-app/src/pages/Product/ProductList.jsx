// import { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import api from "../../api/axiosInstance";
// import ProductCard from "../../components/product/ProductCard";
// import FilterSidebar from "../../components/product/FilterSidebar";
// import { SlidersHorizontal, X } from "lucide-react"; // Added X icon for close

// function ProductList() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filtersVisible, setFiltersVisible] = useState(false);
//   const [activeFilters, setActiveFilters] = useState(null);
//   const location = useLocation();

//   const queryParams = new URLSearchParams(location.search);
//   const categoryQuery = queryParams.get("category");
//   const searchQuery = queryParams.get("search");

//   useEffect(() => {
//     fetchProducts();
//   }, [categoryQuery, searchQuery]);

//   const fetchProducts = async (appliedFilters = null) => {
//     setLoading(true);
//     try {
//       let res;
//       if (appliedFilters) {
//         const { category, minPrice, maxPrice, inStockOnly } = appliedFilters;
//         if (category) {
//           res = await api.get(`/Product/category/name/${encodeURIComponent(category)}`);
//         } else {
//           res = await api.get("/Product");
//         }
//         let filtered = res.data;
//         filtered = filtered.filter(
//           (p) => p.price >= minPrice && p.price <= maxPrice
//         );
//         if (inStockOnly) filtered = filtered.filter((p) => !p.isOutOfStock);
//         setProducts(filtered);
//       } else if (categoryQuery) {
//         res = await api.get(`/Product/category/name/${encodeURIComponent(categoryQuery)}`);
//         setProducts(res.data);
//       } else if (searchQuery) {
//         res = await api.get(`/Product/name/${encodeURIComponent(searchQuery)}`);
//         setProducts(res.data);
//       } else {
//         res = await api.get("/Product");
//         setProducts(res.data);
//       }
//     } catch (err) {
//       console.error("Error fetching products:", err);
//       setProducts([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleApplyFilters = (filters) => {
//     setActiveFilters(filters);
//     fetchProducts(filters);
//     setFiltersVisible(false); // Close sidebar after applying filters
//   };

//   return (
//     <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8">
//       {/* Header Row */}
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-bold">
//           {categoryQuery
//             ? `Category: ${categoryQuery}`
//             : searchQuery
//             ? `Results for "${searchQuery}"`
//             : "All Products"}
//         </h1>

//         {/* ✅ Floating Filter Icon (always visible) */}
//         <button
//           onClick={() => setFiltersVisible((prev) => !prev)}
//           className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition z-50"
//           title="Toggle Filters"
//         >
//           <SlidersHorizontal size={20} />
//         </button>
//       </div>

//       {/* ✅ Overlay Background when sidebar visible */}
//       {filtersVisible && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-40 transition-opacity duration-300"
//           onClick={() => setFiltersVisible(false)}
//         />
//       )}

//       {/* ✅ Sidebar with smooth animation */}
//       <div
//         className={`fixed top-0 left-0 h-full w-72 bg-white shadow-lg transform transition-transform duration-500 ease-in-out z-50
//         ${filtersVisible ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         {/* Close Icon */}
//         <div className="flex items-center justify-between p-4 border-b">
//           <h2 className="text-lg font-semibold">Filters</h2>
//           <button
//             onClick={() => setFiltersVisible(false)}
//             className="p-2 hover:bg-gray-100 rounded-full"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <div className="p-5 overflow-y-auto h-full">
//           <FilterSidebar onApplyFilters={handleApplyFilters} />
//         </div>
//       </div>

//       {/* ✅ Product Grid (unchanged) */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {loading ? (
//           [...Array(8)].map((_, i) => (
//             <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-72" />
//           ))
//         ) : products.length > 0 ? (
//           products.map((p) => (
//             <Link
//               key={p.productId}
//               to={`/products/${p.productId}`}
//               style={{ textDecoration: "none", color: "inherit" }}
//             >
//               <ProductCard product={p} />
//             </Link>
//           ))
//         ) : (
//           <p className="text-gray-500 text-center mt-10">
//             No products found. Try different filters.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ProductList;

import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../../api/axiosInstance";
import ProductCard from "../../components/product/ProductCard";
import FilterSidebar from "../../components/product/FilterSidebar";
import { SlidersHorizontal, X } from "lucide-react";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtersVisible, setFiltersVisible] = useState(false);
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const categoryQuery = queryParams.get("category");
  const searchQuery = queryParams.get("search");

  useEffect(() => {
    fetchProducts();
  }, [categoryQuery, searchQuery]);

  const fetchProducts = async (appliedFilters = null) => {
    setLoading(true);
    try {
      let res;
      if (appliedFilters) {
        const { category, minPrice, maxPrice, inStockOnly } = appliedFilters;
        if (category) {
          res = await api.get(`/Product/category/name/${encodeURIComponent(category)}`);
        } else {
          res = await api.get("/Product");
        }
        let filtered = res.data;
        filtered = filtered.filter(
          (p) => p.price >= minPrice && p.price <= maxPrice
        );
        if (inStockOnly) filtered = filtered.filter((p) => !p.isOutOfStock);
        setProducts(filtered);
      } else if (categoryQuery) {
        res = await api.get(`/Product/category/name/${encodeURIComponent(categoryQuery)}`);
        setProducts(res.data);
      } else if (searchQuery) {
        res = await api.get(`/Product/name/${encodeURIComponent(searchQuery)}`);
        setProducts(res.data);
      } else {
        res = await api.get("/Product");
        setProducts(res.data);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyFilters = (filters) => {
    fetchProducts(filters);
    setFiltersVisible(false);
  };

  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-6 sticky top-20 bg-white z-40 py-2">
        <h1 className="text-2xl font-bold">
          {categoryQuery
            ? `Category: ${categoryQuery}`
            : searchQuery
            ? `Results for "${searchQuery}"`
            : "All Products"}
        </h1>

        {/* ✅ Sticky Filter Icon */}
        <button
          onClick={() => setFiltersVisible((prev) => !prev)}
          className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition z-50"
          title="Toggle Filters"
        >
          <SlidersHorizontal size={20} />
        </button>
      </div>

      {/* Overlay */}
      {filtersVisible && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={() => setFiltersVisible(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-lg transform transition-transform duration-500 ease-in-out z-50
        ${filtersVisible ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button
            onClick={() => setFiltersVisible(false)}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5 overflow-y-auto h-full">
          <FilterSidebar onApplyFilters={handleApplyFilters} />
        </div>
      </div>

      {/* ✅ 4x4 Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {loading ? (
          [...Array(8)].map((_, i) => (
            <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-72" />
          ))
        ) : products.length > 0 ? (
          products.map((p) => (
            <Link
              key={p.productId}
              to={`/products/${p.productId}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <ProductCard product={p} />
            </Link>
          ))
        ) : (
          <p className="text-gray-500 text-center mt-10">
            No products found. Try different filters.
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
