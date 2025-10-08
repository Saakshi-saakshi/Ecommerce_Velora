// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axiosInstance";
// import { toast } from "react-toastify";

// // ✅ New imports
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

//  return (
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

//         {/* ✅ Features Section (above footer) */}
//         <Features />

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
//                   className="bg-white shadow-md rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition"
//                   onClick={() => navigate(`/products/${product.productId}`)}
//                 >
//                   {product.imageUrl ? (
//                     <img
//                       src={product.imageUrl}
//                       alt={product.name}
//                       className="w-full h-48 object-cover"
//                     />
//                   ) : (
//                     <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
//                       No Image
//                     </div>
//                   )}
//                   <div className="p-4">
//                     <h3 className="text-lg font-semibold truncate">
//                       {product.name}
//                     </h3>
//                     <p className="text-[#ff823a] font-bold mt-1">
//                       ₹{product.price}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </section>
//       </main>

//       {/* ✅ Footer (now attached properly to bottom) */}
//       <Footer />
//     </div>
//   );
// }

// export default Home;

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axiosInstance";
// import { toast } from "react-toastify";

// // ✅ New imports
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
//                   className="bg-white shadow-md rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition"
//                   onClick={() => navigate(`/products/${product.productId}`)}
//                 >
//                   {product.imageUrl ? (
//                     <img
//                       src={product.imageUrl}
//                       alt={product.name}
//                       className="w-full h-48 object-cover"
//                     />
//                   ) : (
//                     <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
//                       No Image
//                     </div>
//                   )}
//                   <div className="p-4">
//                     <h3 className="text-lg font-semibold truncate">
//                       {product.name}
//                     </h3>
//                     <p className="text-[#ff823a] font-bold mt-1">
//                       ₹{product.price}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </section>
//       </main>

//       {/* ✅ Features Section (above footer) */}
//       <Features />

//       {/* ✅ Footer */}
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

// ✅ New imports
import Features from "../components/common/Features";
import Footer from "../components/common/Footer";

function Home() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await api.get("/Product");
        setProducts(res.data);
      } catch (err) {
        toast.error("Failed to load products");
      }
    }
    fetchProducts();
  }, []);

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
          {products.length === 0 ? (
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

      {/* ✅ Features Section (above footer) */}
      <Features />

      {/* ✅ Footer */}
      <Footer />
    </div>
  );
}

export default Home;
