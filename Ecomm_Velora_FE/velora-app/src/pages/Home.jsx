// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axiosInstance";
// import { toast } from "react-toastify";
// import ProductCard from "../components/product/ProductCard";

// //  New imports
// import Features from "../components/common/Features";
// import Footer from "../components/common/Footer";

// function Home() {
//   const [products, setProducts] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     async function fetchProducts() {
//       try {
//         const res = await api.get("/Product");
//         setProducts(res.data);
//       } catch (err) {
//         toast.error("Failed to load products");
//       }
//     }
//     fetchProducts();
//   }, []);

//   return (
//     <div className="flex flex-col min-h-screen">
//       {/* Main content area */}
//       <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
//         {/* Hero section */}
//         <section className="text-center mb-10">
//           <h1 className="text-4xl font-extrabold mb-3 font-bricolage">
//             Welcome to <span className="text-[#ff823a]">Velora</span>
//           </h1>
//           <p className="text-gray-600 font-Jakarta">
//             Shop your favorite products from electronics, fashion, and more
//           </p>
//         </section>

//         {/* Product grid */}
//         <section className="mt-12">
//           <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
//           {products.length === 0 ? (
//             <p className="text-gray-500">No products available.</p>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//               {products.slice(0, 8).map((product) => (
//                 <div
//                   key={product.productId}
//                   onClick={() => navigate(`/products/${product.productId}`)}
//                 >
//                   <ProductCard product={product} />
//                 </div>
//               ))}
//             </div>
//           )}
//         </section>
//       </main>

//       {/*  Features Section (above footer) */}
//       <Features />

//       {/*  Footer */}
//       <Footer />
//     </div>
//   );
// }

// export default Home;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { toast } from "react-toastify";
import ProductCard from "../components/product/ProductCard";
import Features from "../components/common/Features";
import Footer from "../components/common/Footer";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ new loading state
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await api.get("/Product");
        setProducts(res.data);
      } catch (err) {
        toast.error("Failed to load products");
      } finally {
        setLoading(false); // ✅ stop loading after fetch
      }
    }
    fetchProducts();
  }, []);

  // ✅ Simple skeleton UI component
  const SkeletonCard = () => (
    <div className="animate-pulse bg-gray-200 rounded-lg h-64 w-full"></div>
  );

  return (
    <div className="flex flex-col min-h-screen">
      {/* Main content area */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
        {/* Hero section */}
        <section className="text-center mb-10">
          <h1 className="text-4xl font-extrabold mb-3 font-bricolage">
            Welcome to <span className="text-[#ff823a]">Velora</span>
          </h1>
          <p className="text-gray-600 font-Jakarta">
            Shop your favorite products from electronics, fashion, and more
          </p>
        </section>

        {/* Product grid */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Featured Products</h2>

          {loading ? (
            // ✅ Skeleton loading grid
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <p className="text-gray-500">No products available.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(0, 8).map((product) => (
                <div
                  key={product.productId}
                  onClick={() => navigate(`/products/${product.productId}`)}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Features Section (above footer) */}
      <Features />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;

