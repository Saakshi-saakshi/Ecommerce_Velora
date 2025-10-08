import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Menu, X, LogOut } from "lucide-react";

function SellerHeader() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/seller" },
    { name: "My Products", path: "/seller/my-products" },
    { name: "Manage Products", path: "/seller/product-form" },
    { name: "Orders", path: "/seller/orders" },
    { name: "Payments", path: "/seller/payments" },
    { name: "Reviews", path: "/seller/reviews" }, 
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F8F6FF] border-b border-[#E0E0E0] font-[Poppins]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        {/* LOGO */}
        <Link
          to="/seller"
          className="flex items-center text-2xl font-extrabold tracking-tight"
        >
          <span className="text-black">Vel</span>
          <span className="text-[#ff823a]">ora</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`${
                location.pathname === item.path
                  ? "text-[#A78BFA] font-semibold"
                  : "text-[#333333]"
              } hover:text-[#A78BFA] transition`}
            >
              {item.name}
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="ml-4 flex items-center gap-1 px-3 py-1.5 rounded-md text-sm bg-black text-white hover:bg-[#A78BFA] hover:text-black transition"
          >
            <LogOut size={16} />
            Logout
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded hover:bg-[#EAE2FF] transition"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#F8F6FF] border-t border-[#E0E0E0] shadow-lg">
          <nav className="flex flex-col px-6 py-4 space-y-3 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`${
                  location.pathname === item.path
                    ? "text-[#A78BFA] font-semibold"
                    : "text-[#333333]"
                } hover:text-[#A78BFA] transition`}
              >
                {item.name}
              </Link>
            ))}

            <button
              onClick={() => {
                setMenuOpen(false);
                handleLogout();
              }}
              className="mt-3 flex items-center gap-2 text-[#FF6B6B] hover:text-[#A78BFA] transition"
            >
              <LogOut size={16} />
              Logout
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

export default SellerHeader;
