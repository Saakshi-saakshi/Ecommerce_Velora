// import { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   LayoutDashboard,
//   Users,
//   Folder,
//   ClipboardList,
//   CreditCard,
//   Menu,
//   ChevronLeft,
//   X,
// } from "lucide-react";

// function AdminSidebar() {
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const location = useLocation();

//   const navItems = [
//     { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/admin" },
//     { name: "Users", icon: <Users size={20} />, path: "/admin/users" },
//     { name: "Categories", icon: <Folder size={20} />, path: "/admin/categories" },
//     { name: "Orders", icon: <ClipboardList size={20} />, path: "/admin/orders" },
//     { name: "Payments", icon: <CreditCard size={20} />, path: "/admin/payments" },
//   ];

//   return (
//     <aside
//       className={`fixed top-0 left-0 h-screen bg-[#1E1E2D] text-white transition-all duration-300 shadow-lg z-50 ${
//         isCollapsed ? "w-20" : "w-64"
//       }`}
//     >
//       {/* ===== Logo + Toggle Button ===== */}
//       <div className="flex items-center justify-between px-4 h-16 border-b border-[#2C2C3A]">
//         {!isCollapsed && (
//           <h1 className="text-xl font-extrabold tracking-tight text-[#6C63FF]">
//             Velora<span className="text-gray-300 text-sm ml-1">Admin</span>
//           </h1>
//         )}
//         <button
//           onClick={() => setIsCollapsed(!isCollapsed)}
//           className="text-gray-400 hover:text-white transition"
//         >
//           {isCollapsed ? <Menu size={22} /> : <ChevronLeft size={22} />}
//         </button>
//       </div>

//       {/* ===== Navigation Links ===== */}
//       <nav className="flex flex-col gap-1 mt-4 px-2">
//         {navItems.map((item) => {
//           const active = location.pathname === item.path;
//           return (
//             <Link
//               key={item.name}
//               to={item.path}
//               className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200
//                 ${
//                   active
//                     ? "bg-[#6C63FF] text-white shadow-md"
//                     : "text-gray-300 hover:bg-[#2C2C3A] hover:text-white"
//                 }
//               `}
//             >
//               <span className="min-w-[24px]">{item.icon}</span>
//               {!isCollapsed && <span>{item.name}</span>}
//             </Link>
//           );
//         })}
//       </nav>

//       {/* ===== Mobile Close Button ===== */}
//       <button
//         onClick={() => setIsCollapsed(!isCollapsed)}
//         className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-white md:hidden"
//       >
//         <X size={20} />
//       </button>
//     </aside>
//   );
// }

// export default AdminSidebar;

import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Folder,
  ClipboardList,
  CreditCard,
  Menu,
  ChevronLeft,
  X,
  LogOut,
  UserCircle,
  LogIn,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

function AdminSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { token, logout } = useAuth();

  const navItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/admin" },
    { name: "Users", icon: <Users size={20} />, path: "/admin/users" },
    { name: "Categories", icon: <Folder size={20} />, path: "/admin/categories" },
    { name: "Orders", icon: <ClipboardList size={20} />, path: "/admin/orders" },
    { name: "Payments", icon: <CreditCard size={20} />, path: "/admin/payments" },
  ];

  const handleProfile = () => navigate("/profile");

  const handleLogout = () => {
    logout();
    toast.info("Logged out successfully");
    navigate("/");
  };

  const handleLogin = () => navigate("/login");

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-[#1E1E2D] text-white transition-all duration-300 shadow-lg z-50 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* ===== Logo + Toggle Button ===== */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-[#2C2C3A]">
        {!isCollapsed && (
          <h1 className="text-2xl font-extrabold tracking-tight">
            <span className="text-gray-100">Vel</span>
            <span className="text-[#ff823a]">ora</span>
            <span className="text-gray-300 text-sm ml-1">&nbsp;&nbsp;&nbsp;&nbsp;Admin</span>
          </h1>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-gray-400 hover:text-white transition"
        >
          {isCollapsed ? <Menu size={22} /> : <ChevronLeft size={22} />}
        </button>
      </div>

      {/* ===== Navigation Links ===== */}
      <nav className="flex flex-col gap-1 mt-4 px-2">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200
                ${
                  active
                    ? "bg-[#6C63FF] text-white shadow-md"
                    : "text-gray-300 hover:bg-[#2C2C3A] hover:text-white"
                }
              `}
            >
              <span className="min-w-[24px]">{item.icon}</span>
              {!isCollapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* ===== Bottom Section: Auth Buttons ===== */}
      <div className="absolute bottom-6 w-full px-3">
        <div className="flex flex-col gap-2">
          {token ? (
            <>
              {/* Profile */}
              <button
                onClick={handleProfile}
                className="flex items-center gap-3 px-4 py-2 rounded-lg bg-[#2C2C3A] hover:bg-[#6C63FF] text-gray-300 hover:text-white transition"
              >
                <UserCircle size={18} />
                {!isCollapsed && <span>Profile</span>}
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-2 rounded-lg bg-[#2C2C3A] hover:bg-red-600 text-gray-300 hover:text-white transition"
              >
                <LogOut size={18} />
                {!isCollapsed && <span>Logout</span>}
              </button>
            </>
          ) : (
            <button
              onClick={handleLogin}
              className="flex items-center gap-3 px-4 py-2 rounded-lg bg-[#6C63FF] hover:bg-[#5a54e0] text-white transition"
            >
              <LogIn size={18} />
              {!isCollapsed && <span>Login</span>}
            </button>
          )}
        </div>

        {/* Mobile Close Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-white md:hidden"
        >
          <X size={20} />
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
