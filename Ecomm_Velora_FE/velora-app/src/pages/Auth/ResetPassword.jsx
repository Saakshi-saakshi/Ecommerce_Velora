import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../api/axiosInstance";

function ResetPassword() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    token: "",
    newPassword: "",
  });

  // Auto-load email & token from localStorage
  useEffect(() => {
    const savedEmail = localStorage.getItem("resetEmail") || "";
    const savedToken = localStorage.getItem("resetToken") || "";
    setForm({ email: savedEmail, token: savedToken, newPassword: "" });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ Fixed PascalCase keys
      await api.post("/Auth/reset-password", {
        Email: form.email,
        Token: form.token,
        NewPassword: form.newPassword,
      });

      toast.success("Password has been reset successfully! Please log in with your new password.");
      localStorage.removeItem("resetToken");
      localStorage.removeItem("resetEmail");
      navigate("/login");
    } catch (err) {
      console.error(err);
      toast.error("Failed to reset password");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Reset Password
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email (readonly) */}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              readOnly
              className="w-full border rounded-lg px-3 py-2 bg-gray-100 cursor-not-allowed"
            />
          </div>

          {/* ✅ Token (hidden but still functional) */}
          <input
            type="hidden"
            name="token"
            value={form.token}
            readOnly
            />

          {/* New Password */}
          <div>
            <label className="block text-sm font-medium mb-1">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={form.newPassword}
              onChange={handleChange}
              placeholder="Enter new password"
              required
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#ff823a]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#ff823a] text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
