// import { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext"; // ✅ fixed path
// import { getProfile, updateProfile } from "../../api/authApi"; // ✅ fixed path
// function Profile() {
//   const navigate = useNavigate();
//   const { token, logout } = useAuth();
//   const [profile, setProfile] = useState({
//     fullName: "",
//     email: "",
//     sellerName: "",
//     address: "",
//   });
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   // ✅ Fetch user profile on mount
//   useEffect(() => {
//     if (!token) {
//       toast.warning("Please login first");
//       navigate("/login");
//       return;
//     }

//     async function fetchProfile() {
//       try {
//         const res = await getProfile();
//         setProfile({
//           fullName: res.fullName || "",
//           email: res.email || "",
//           sellerName: res.sellerName || "",
//           address: res.address || "",
//         });
//       } catch (err) {
//         toast.error("Failed to load profile");
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchProfile();
//   }, [token, navigate]);

//   // ✅ Handle input changes
//   const handleChange = (e) => {
//     setProfile({ ...profile, [e.target.name]: e.target.value });
//   };

//   // ✅ Save updated profile
//   const handleSave = async (e) => {
//     e.preventDefault();
//     setSaving(true);
//     try {
//       await updateProfile({
//         fullName: profile.fullName,
//         sellerName: profile.sellerName,
//         address: profile.address,
//       });
//       toast.success("Profile updated successfully!");
//     } catch (err) {
//       toast.error("Failed to update profile");
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) return <div className="text-center mt-20">Loading...</div>;

//   return (
//     <div className="max-w-lg mx-auto mt-24 bg-white shadow-lg p-8 rounded-lg border">
//       <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
//         My Profile
//       </h1>

//       <form onSubmit={handleSave} className="space-y-4">
//         {/* Full Name */}
//         <div>
//           <label className="block text-sm font-medium mb-1">Full Name</label>
//           <input
//             type="text"
//             name="fullName"
//             value={profile.fullName}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#ff823a]"
//           />
//         </div>

//         {/* Email (readonly) */}
//         <div>
//           <label className="block text-sm font-medium mb-1">Email</label>
//           <input
//             type="email"
//             name="email"
//             value={profile.email}
//             readOnly
//             className="w-full border rounded-lg px-3 py-2 bg-gray-100 cursor-not-allowed"
//           />
//         </div>

//         {/* Seller Name */}
//         <div>
//           <label className="block text-sm font-medium mb-1">Seller Name</label>
//           <input
//             type="text"
//             name="sellerName"
//             value={profile.sellerName}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#ff823a]"
//           />
//         </div>

//         {/* Address */}
//         <div>
//           <label className="block text-sm font-medium mb-1">Address</label>
//           <textarea
//             name="address"
//             rows="3"
//             value={profile.address}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#ff823a]"
//           />
//         </div>

//         {/* Save Button */}
//         <button
//           type="submit"
//           disabled={saving}
//           className="w-full bg-[#ff823a] text-white py-2 rounded-lg hover:bg-orange-600 transition disabled:opacity-50"
//         >
//           {saving ? "Saving..." : "Save Changes"}
//         </button>

//         {/* Logout Button */}
//         <button
//           type="button"
//           onClick={() => {
//             logout();
//             toast.info("Logged out successfully");
//             navigate("/");
//           }}
//           className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition"
//         >
//           Logout
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Profile;


import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getProfile, updateProfile } from "../../api/authApi";

function Profile() {
  const navigate = useNavigate();
  const { token, roles, logout } = useAuth();
  const isSeller = roles.includes("Seller"); // ✅ only for seller
  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    sellerName: "",
    address: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ✅ Fetch user profile
  useEffect(() => {
    if (!token) {
      toast.warning("Please login first");
      navigate("/login");
      return;
    }

    async function fetchProfile() {
      try {
        const res = await getProfile();
        setProfile({
          fullName: res.fullName || "",
          email: res.email || "",
          sellerName: res.sellerName || "",
          address: res.address || "",
        });
      } catch (err) {
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [token, navigate]);

  // ✅ Handle input changes
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // ✅ Save profile changes
  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        fullName: profile.fullName,
        address: profile.address,
        sellerName: isSeller ? profile.sellerName : undefined, // ✅ only send if seller
      });
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center mt-20">Loading...</div>;

  return (
    <div className="max-w-lg mx-auto mt-24 bg-white shadow-lg p-8 rounded-lg border">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
        My Profile
      </h1>

      <form onSubmit={handleSave} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={profile.fullName}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#ff823a]"
          />
        </div>

        {/* Email (readonly) */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            readOnly
            className="w-full border rounded-lg px-3 py-2 bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* ✅ Seller Name (only visible for sellers) */}
        {isSeller && (
          <div>
            <label className="block text-sm font-medium mb-1">Seller Name</label>
            <input
              type="text"
              name="sellerName"
              value={profile.sellerName}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#ff823a]"
            />
          </div>
        )}

        {/* Address */}
        <div>
          <label className="block text-sm font-medium mb-1">Address</label>
          <textarea
            name="address"
            rows="3"
            value={profile.address}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#ff823a]"
          />
        </div>

        {/* Save Button */}
        <button
          type="submit"
          disabled={saving}
          className="w-full bg-[#ff823a] text-white py-2 rounded-lg hover:bg-orange-600 transition disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>

        {/* Logout Button */}
        <button
          type="button"
          onClick={() => {
            logout();
            toast.info("Logged out successfully");
            navigate("/");
          }}
          className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition"
        >
          Logout
        </button>
      </form>
    </div>
  );
}

export default Profile;
