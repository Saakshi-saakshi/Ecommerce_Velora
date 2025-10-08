// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import api from "../../api/axiosInstance";

// function ForgotPassword() {
//   const [email, setEmail] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await api.post("/Auth/forgot-password", { email });

//       toast.success(res.data.message || "Reset link generated!");

//       // ✅ Save token & email for ResetPassword page
//       if (res.data.token) {
//         localStorage.setItem("resetToken", res.data.token);
//         localStorage.setItem("resetEmail", email);
//       }

//       navigate("/reset-password");
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to request password reset");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-50">
//       <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
//         <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
//           Forgot Password
//         </h1>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium mb-1">Email</label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your registered email"
//               required
//               className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-primary text-white py-2 px-4 rounded-lg hover:opacity-90 transition"
//           >
//             Send Reset Link
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default ForgotPassword;

import { useState } from "react"; 
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../api/axiosInstance";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // ✅ Fixed PascalCase key
      const res = await api.post("/Auth/forgot-password", { Email: email });

      toast.success(res.data.message || "Reset link generated!");

      if (res.data.token) {
        localStorage.setItem("resetToken", res.data.token);
        localStorage.setItem("resetEmail", email);
      }

      navigate("/reset-password");
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || "Failed to request password reset"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md border">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Forgot Password
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              required
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#ff823a]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#ff823a] text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;

