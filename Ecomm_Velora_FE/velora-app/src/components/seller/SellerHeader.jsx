import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Menu, X, LogOut } from "lucide-react";
import logo from "../../assets/logo.jpeg"; //  logo imported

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
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#60CCF8] font-[Poppins]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        {/*  Logo Section */}
<Link
  to="/seller"
  className="flex items-center text-2xl font-extrabold tracking-tight"
>
  <img
    src={logo}
    alt="Velora Logo"
    className="w-12 h-12 object-contain rounded-full mr-3"
  />
  <span className="text-black">Vel</span>
  <span className="text-[#ff823a]">ora</span>
</Link>


        {/*  Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`transition ${
                location.pathname === item.path
                  ? "text-black font-semibold"
                  : "text-[#60CCF8]"
              } hover:text-black`}
            >
              {item.name}
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="ml-4 flex items-center gap-1 px-3 py-1.5 rounded-md text-sm bg-[#60CCF8] text-white hover:bg-black hover:text-white transition"
          >
            <LogOut size={16} />
            Logout
          </button>
        </nav>

        {/*  Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded hover:bg-[#E0F8FF] transition text-[#60CCF8] hover:text-black"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/*  Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#60CCF8] shadow-lg">
          <nav className="flex flex-col px-6 py-4 space-y-3 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`transition ${
                  location.pathname === item.path
                    ? "text-black font-semibold"
                    : "text-[#60CCF8]"
                } hover:text-black`}
              >
                {item.name}
              </Link>
            ))}

            <button
              onClick={() => {
                setMenuOpen(false);
                handleLogout();
              }}
              className="mt-3 flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-[#60CCF8] text-white hover:bg-black hover:text-white transition"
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

