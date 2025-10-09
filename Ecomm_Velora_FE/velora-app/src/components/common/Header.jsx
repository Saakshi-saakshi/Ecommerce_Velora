// import { Link, useNavigate } from "react-router-dom";
// import { User, ShoppingCart, Search, Menu, X } from "lucide-react";
// import { toast } from "react-toastify";
// import { useState, useEffect } from "react";
// import { useAuth } from "../../context/AuthContext";
// import { useCartContext } from "../../context/CartContext";
// import api from "../../api/axiosInstance";
// import logo from "../../assets/logo.jpeg"; //  logo added

// function Header() {
//   const navigate = useNavigate();
//   const { token, roles, logout } = useAuth();
//   const { cartCount, refreshCartCount } = useCartContext();

//   const isAdmin = roles.includes("Admin");
//   const isSeller = roles.includes("Seller");
//   const isCustomer = roles.includes("Customer");

//   const [search, setSearch] = useState("");
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState("");
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [userInitials, setUserInitials] = useState("");

//   //  Load profile
//   useEffect(() => {
//     if (!token) return;
//     async function fetchUserProfile() {
//       try {
//         const res = await api.get("/Auth/profile");
//         const fullName = res.data.fullName || "";
//         localStorage.setItem("userFullName", fullName);
//         if (fullName) {
//           const initials = fullName
//             .split(" ")
//             .map((n) => n[0]?.toUpperCase())
//             .slice(0, 2)
//             .join("");
//           setUserInitials(initials);
//         }
//       } catch (err) {
//         console.error("Error fetching user profile:", err);
//       }
//     }
//     fetchUserProfile();
//   }, [token]);

//   //  Load categories
//   useEffect(() => {
//     api
//       .get("/Category")
//       .then((res) => setCategories(res.data))
//       .catch(() => console.error("Error loading categories"));
//   }, []);

//   //  Auto refresh cart count
//   useEffect(() => {
//     if (token && isCustomer) {
//       refreshCartCount();
//     }
//   }, [token, isCustomer, refreshCartCount]);

//   useEffect(() => {
//     const handleCartUpdate = () => {
//       if (token && isCustomer) refreshCartCount();
//     };
//     window.addEventListener("cartUpdated", handleCartUpdate);
//     return () => window.removeEventListener("cartUpdated", handleCartUpdate);
//   }, [token, isCustomer, refreshCartCount]);

//   const handleLogout = () => {
//     logout();
//     toast.info("Logged out successfully");
//     navigate("/");
//   };

//   const handleSearchSubmit = (e) => {
//     e.preventDefault();
//     if (selectedCategory) {
//       navigate(`/products?category=${encodeURIComponent(selectedCategory)}`);
//     } else if (search.trim()) {
//       navigate(`/products?search=${encodeURIComponent(search.trim())}`);
//     }
//     setSearch("");
//   };

//   const handleProfileClick = () => {
//     if (!token) {
//       toast.warning("Please login first");
//       navigate("/login");
//     } else {
//       navigate("/profile");
//     }
//   };

//   const handleCartClick = () => {
//     if (!token) {
//       toast.warning("Please login to view cart");
//       navigate("/login");
//       return;
//     }
//     if (!isCustomer) {
//       toast.warning("Only customers can view the cart");
//       return;
//     }
//     navigate("/cart");
//   };

//   return (
//     <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 transition-all duration-300">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="h-16 flex items-center justify-between">
//           {/*  Logo and Title */}
//           <Link to="/" className="flex items-center space-x-2">
//             <img
//               src={logo}
//               alt="Velora Logo"
//               className="w-10 h-10 object-contain rounded-full"
//             />
//             <span className="text-2xl font-extrabold">
//               <span className="text-black">Vel</span>
//               <span className="text-[#ff823a]">ora</span>
//             </span>
//           </Link>

//           {/*  Right Section (Desktop) */}
//           <div className="hidden md:flex items-center space-x-4">
//             {/* Search */}
//             <form
//               onSubmit={handleSearchSubmit}
//               className="flex items-center bg-gray-100 rounded-lg px-2 py-1"
//             >
//               <select
//                 value={selectedCategory}
//                 onChange={(e) => {
//                   const value = e.target.value;
//                   setSelectedCategory(value);
//                   setSearch("");
//                   if (value) {
//                     navigate(`/products?category=${encodeURIComponent(value)}`);
//                   } else {
//                     navigate("/products");
//                   }
//                 }}
//                 className="bg-transparent text-sm border-r border-gray-300 pr-2 outline-none"
//               >
//                 <option value="">All Categories</option>
//                 {categories.map((cat) => (
//                   <option key={cat.categoryId} value={cat.name}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>

//               <input
//                 type="text"
//                 placeholder="Search products..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="bg-transparent outline-none text-sm px-2 w-48"
//               />
//               <button
//                 type="submit"
//                 className="p-1 hover:text-[#ff823a] transition"
//               >
//                 <Search size={18} />
//               </button>
//             </form>

//             {/* Auth Buttons */}
//             {!token ? (
//               <>
//                 <Link
//                   to="/login"
//                   className="text-sm px-3 py-1 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition"
//                 >
//                   Login
//                 </Link>
//                 <Link
//                   to="/register"
//                   className="text-sm px-3 py-1 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition"
//                 >
//                   Register
//                 </Link>
//               </>
//             ) : (
//               <button
//                 onClick={handleLogout}
//                 className="text-sm px-3 py-1 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition"
//               >
//                 Logout
//               </button>
//             )}

//             {/* Profile */}
//             <button
//               onClick={handleProfileClick}
//               className="w-9 h-9 flex items-center justify-center rounded-full bg-[#ff823a] text-white text-sm font-semibold"
//             >
//               {userInitials ? userInitials : <User size={18} />}
//             </button>

//             {/* Cart */}
//             {!isAdmin && !isSeller && (
//               <button
//                 onClick={handleCartClick}
//                 className="relative p-2 rounded hover:bg-gray-100"
//               >
//                 <ShoppingCart size={20} />
//                 <span className="absolute -top-1 -right-1 text-xs font-bold text-white bg-[#ff823a] rounded-full px-2 py-0.5">
//                   {cartCount}
//                 </span>
//               </button>
//             )}
//           </div>

//           {/*  Hamburger (Mobile) */}
//           <div className="md:hidden flex items-center space-x-2">
//             <button
//               onClick={() => setMenuOpen(!menuOpen)}
//               className="p-2 rounded hover:bg-gray-100 transition"
//             >
//               {menuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/*  Mobile Menu */}
//       {menuOpen && (
//         <nav className="md:hidden bg-white border-t shadow-md flex flex-col items-center py-4 space-y-3">
//           <Link
//             to="/"
//             className="hover:text-[#ff823a] transition"
//             onClick={() => setMenuOpen(false)}
//           >
//             Home
//           </Link>
//           <Link
//             to="/products"
//             className="hover:text-[#ff823a] transition"
//             onClick={() => setMenuOpen(false)}
//           >
//             Products
//           </Link>

//           {isCustomer && (
//             <>
//               <Link
//                 to="/orders"
//                 className="hover:text-[#ff823a]"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 Orders
//               </Link>
//               <Link
//                 to="/payment"
//                 className="hover:text-[#ff823a]"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 Payments
//               </Link>
//               <Link
//                 to="/checkout"
//                 className="hover:text-[#ff823a]"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 Checkout
//               </Link>
//             </>
//           )}

//           {isAdmin && (
//             <>
//               <Link
//                 to="/admin"
//                 className="hover:text-[#ff823a]"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 Admin Dashboard
//               </Link>
//               <Link
//                 to="/admin/categories"
//                 className="hover:text-[#ff823a]"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 Manage Categories
//               </Link>
//             </>
//           )}

//           {/*  Login/Register inside mobile menu */}
//           {!token && (
//             <>
//               <Link
//                 to="/login"
//                 className="text-sm px-4 py-2 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition w-4/5 text-center"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 Login
//               </Link>
//               <Link
//                 to="/register"
//                 className="text-sm px-4 py-2 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition w-4/5 text-center"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 Register
//               </Link>
//             </>
//           )}

//           {token && (
//             <button
//               onClick={() => {
//                 handleLogout();
//                 setMenuOpen(false);
//               }}
//               className="text-sm px-4 py-2 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition w-4/5"
//             >
//               Logout
//             </button>
//           )}
//         </nav>
//       )}
//     </header>
//   );
// }

// export default Header;

import { Link, useNavigate } from "react-router-dom";
import { User, ShoppingCart, Search, Menu, X } from "lucide-react";
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useCartContext } from "../../context/CartContext";
import api from "../../api/axiosInstance";
import logo from "../../assets/logo.jpeg"; //  logo added

function Header() {
  const navigate = useNavigate();
  const { token, roles, logout } = useAuth();
  const { cartCount, refreshCartCount } = useCartContext();

  const isAdmin = roles.includes("Admin");
  const isSeller = roles.includes("Seller");
  const isCustomer = roles.includes("Customer");

  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [userInitials, setUserInitials] = useState("");

  //  Load profile
  useEffect(() => {
    if (!token) return;
    async function fetchUserProfile() {
      try {
        const res = await api.get("/Auth/profile");
        const fullName = res.data.fullName || "";
        localStorage.setItem("userFullName", fullName);
        if (fullName) {
          const initials = fullName
            .split(" ")
            .map((n) => n[0]?.toUpperCase())
            .slice(0, 2)
            .join("");
          setUserInitials(initials);
        }
      } catch (err) {
        console.error("Error fetching user profile:", err);
      }
    }
    fetchUserProfile();
  }, [token]);

  //  Load categories
  useEffect(() => {
    api
      .get("/Category")
      .then((res) => setCategories(res.data))
      .catch(() => console.error("Error loading categories"));
  }, []);

  //  Auto refresh cart count
  useEffect(() => {
    if (token && isCustomer) {
      refreshCartCount();
    }
  }, [token, isCustomer, refreshCartCount]);

  useEffect(() => {
    const handleCartUpdate = () => {
      if (token && isCustomer) refreshCartCount();
    };
    window.addEventListener("cartUpdated", handleCartUpdate);
    return () => window.removeEventListener("cartUpdated", handleCartUpdate);
  }, [token, isCustomer, refreshCartCount]);

  const handleLogout = () => {
    logout();
    toast.info("Logged out successfully");
    navigate("/");
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (selectedCategory) {
      navigate(`/products?category=${encodeURIComponent(selectedCategory)}`);
    } else if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
    }
    setSearch("");
  };

  const handleProfileClick = () => {
    if (!token) {
      toast.warning("Please login first");
      navigate("/login");
    } else {
      navigate("/profile");
    }
  };

  const handleCartClick = () => {
    if (!token) {
      toast.warning("Please login to view cart");
      navigate("/login");
      return;
    }
    if (!isCustomer) {
      toast.warning("Only customers can view the cart");
      return;
    }
    navigate("/cart");
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          {/*  Logo and Title */}
          <Link to="/" className="flex items-center space-x-2">
            <img
              src={logo}
              alt="Velora Logo"
              className="w-10 h-10 object-contain rounded-full"
            />
            <span className="text-2xl font-extrabold">
              <span className="text-black">Vel</span>
              <span className="text-[#ff823a]">ora</span>
            </span>
          </Link>

          {/*  Right Section (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search */}
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center bg-gray-100 rounded-lg px-2 py-1"
            >
              <select
                value={selectedCategory}
                onChange={(e) => {
                  const value = e.target.value;
                  setSelectedCategory(value);
                  setSearch("");
                  if (value) {
                    navigate(`/products?category=${encodeURIComponent(value)}`);
                  } else {
                    navigate("/products");
                  }
                }}
                className="bg-transparent text-sm border-r border-gray-300 pr-2 outline-none"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.categoryId} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none text-sm px-2 w-48"
              />
              <button
                type="submit"
                className="p-1 hover:text-[#ff823a] transition"
              >
                <Search size={18} />
              </button>
            </form>

            {/* Auth Buttons */}
            {!token ? (
              <>
                <Link
                  to="/login"
                  className="text-sm px-3 py-1 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="text-sm px-3 py-1 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition"
                >
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="text-sm px-3 py-1 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition"
              >
                Logout
              </button>
            )}

            {/* Profile */}
            <button
              onClick={handleProfileClick}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-[#ff823a] text-white text-sm font-semibold"
            >
              {userInitials ? userInitials : <User size={18} />}
            </button>

            {/* Cart */}
            {!isAdmin && !isSeller && (
              <button
                onClick={handleCartClick}
                className="relative p-2 rounded hover:bg-gray-100"
              >
                <ShoppingCart size={20} />
                <span className="absolute -top-1 -right-1 text-xs font-bold text-white bg-[#ff823a] rounded-full px-2 py-0.5">
                  {cartCount}
                </span>
              </button>
            )}
          </div>

          {/*  Hamburger (Mobile) */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded hover:bg-gray-100 transition"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/*  Mobile Menu */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-t shadow-md flex flex-col items-center py-4 space-y-3">
          <Link
            to="/"
            className="hover:text-[#ff823a] transition"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/products"
            className="hover:text-[#ff823a] transition"
            onClick={() => setMenuOpen(false)}
          >
            Products
          </Link>

          {isCustomer && (
            <>
              <Link
                to="/orders"
                className="hover:text-[#ff823a]"
                onClick={() => setMenuOpen(false)}
              >
                Orders
              </Link>
              <Link
                to="/payment"
                className="hover:text-[#ff823a]"
                onClick={() => setMenuOpen(false)}
              >
                Payments
              </Link>
              <Link
                to="/checkout"
                className="hover:text-[#ff823a]"
                onClick={() => setMenuOpen(false)}
              >
                Checkout
              </Link>
            </>
          )}

          {isAdmin && (
            <>
              <Link
                to="/admin"
                className="hover:text-[#ff823a]"
                onClick={() => setMenuOpen(false)}
              >
                Admin Dashboard
              </Link>
              <Link
                to="/admin/categories"
                className="hover:text-[#ff823a]"
                onClick={() => setMenuOpen(false)}
              >
                Manage Categories
              </Link>
            </>
          )}

          {/*  Login/Register inside mobile menu */}
          {!token && (
            <>
              <Link
                to="/login"
                className="text-sm px-4 py-2 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition w-4/5 text-center"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-sm px-4 py-2 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition w-4/5 text-center"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </Link>
            </>
          )}

          {token && (
            <button
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
              className="text-sm px-4 py-2 rounded bg-[#ff823a] text-white hover:bg-orange-600 transition w-4/5"
            >
              Logout
            </button>
          )}
        </nav>
      )}
    </header>
  );
}

export default Header;
