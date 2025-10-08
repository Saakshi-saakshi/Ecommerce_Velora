// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { toast } from "react-toastify";
// import { useAuth } from "../../context/AuthContext";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       // ✅ Use login from AuthContext (this already calls /Auth/login internally)
//       const result = await login(email, password);

//       if (result.success) {
//         toast.success(`Welcome back, ${localStorage.getItem("fullName") || localStorage.getItem("username")}!`);

//         // ✅ Redirect based on role
//         const roles = JSON.parse(localStorage.getItem("roles") || "[]");
//         if (roles.includes("Admin")) {
//           navigate("/admin/dashboard");
//         } else if (roles.includes("Seller")) {
//           navigate("/seller/dashboard");
//         } else {
//           navigate("/");
//         }
//       } else {
//         toast.error(result.error || "Login failed!");
//       }
//     } catch (err) {
//       console.error("❌ Login error:", err);
//       toast.error("Something went wrong during login!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-50">
//       <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-md border border-gray-200">
//         <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Email */}
//           <div>
//             <label className="block font-medium mb-1">Email</label>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#ff823a] outline-none"
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block font-medium mb-1">Password</label>
//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//                 className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#ff823a] outline-none"
//               />
//               <span
//                 className="absolute right-3 top-2 cursor-pointer text-sm text-gray-600"
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? "Hide" : "Show"}
//               </span>
//             </div>
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-[#ff823a] text-white py-2 rounded-lg hover:bg-orange-600 transition disabled:opacity-50"
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>

//         {/* Forgot password link */}
//         <p className="text-center text-sm mt-4">
//           <Link
//             to="/forgot-password"
//             className="text-[#ff823a] hover:underline"
//           >
//             Forgot your password?
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // 👈 Added for eye icon

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ Use login from AuthContext (this already calls /Auth/login internally)
      const result = await login(email, password);

      if (result.success) {
        toast.success(`Welcome back, ${localStorage.getItem("fullName") || localStorage.getItem("username")}!`);

        // ✅ Redirect based on role
        const roles = JSON.parse(localStorage.getItem("roles") || "[]");
        if (roles.includes("Admin")) {
          navigate("/admin/dashboard");
        } else if (roles.includes("Seller")) {
          navigate("/seller");
        } else {
          navigate("/");
        }
      } else {
        toast.error(result.error || "Login failed!");
      }
    } catch (err) {
      console.error("❌ Login error:", err);
      toast.error("Something went wrong during login!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-md border border-gray-200">
        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#ff823a] outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block font-medium mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#ff823a] outline-none"
              />
              <span
                className="absolute right-3 top-3 cursor-pointer text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}

              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#ff823a] text-white py-2 rounded-lg hover:bg-orange-600 transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Forgot password link */}
        <p className="text-center text-sm mt-4">
          <Link
            to="/forgot-password"
            className="text-[#ff823a] hover:underline"
          >
            Forgot your password?
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
