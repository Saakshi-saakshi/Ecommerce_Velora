// import { useEffect, useMemo, useState } from "react";
// import AdminLayout from "../../layouts/AdminLayout";
// import api from "../../api/axiosInstance";
// import { toast } from "react-toastify";
// import {
//   Users as UsersIcon,
//   UserCheck,
//   User,
//   RefreshCw,
//   Filter,
//   X,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// export default function UserManagement() {
//   const [users, setUsers] = useState([]);
//   const [roles, setRoles] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filtersOpen, setFiltersOpen] = useState(false);

//   // Filters
//   const [nameQuery, setNameQuery] = useState("");
//   const [roleFilter, setRoleFilter] = useState("");

//   // Pagination
//   const [page, setPage] = useState(1);
//   const pageSize = 10;

//   const [searching, setSearching] = useState(false);

//   useEffect(() => {
//     fetchInitial();
//   }, []);

//   const fetchInitial = async () => {
//     try {
//       setLoading(true);
//       const [usersRes, rolesRes] = await Promise.all([
//         api.get("/auth/all-users"),
//         api.get("/auth/roles"),
//       ]);
//       setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
//       setRoles(Array.isArray(rolesRes.data) ? rolesRes.data : []);
//     } catch (err) {
//       console.error("Failed to load users or roles:", err);
//       toast.error("Failed to load users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearchByName = async () => {
//     const q = nameQuery.trim();
//     if (!q) {
//       await fetchInitial();
//       return;
//     }
//     try {
//       setSearching(true);
//       const res = await api.get(`/auth/users/search?name=${encodeURIComponent(q)}`);
//       setUsers(Array.isArray(res.data) ? res.data : []);
//       setPage(1);
//       setFiltersOpen(false);
//     } catch (err) {
//       console.error("Search users error:", err);
//       toast.error("No users found or search failed");
//     } finally {
//       setSearching(false);
//     }
//   };

//   const filtered = useMemo(() => {
//     let arr = users || [];
//     if (roleFilter) {
//       const rf = roleFilter.toLowerCase();
//       arr = arr.filter((u) =>
//         (u.roles || []).some((r) => (r || "").toLowerCase() === rf)
//       );
//     }
//     return arr;
//   }, [users, roleFilter]);

//   const totalUsers = users.length;
//   const totalCustomers = users.filter((u) => (u.roles || []).includes("Customer")).length;
//   const totalSellers = users.filter((u) => (u.roles || []).includes("Seller")).length;

//   const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
//   const currentPageData = filtered.slice((page - 1) * pageSize, page * pageSize);

//   const gotoPrev = () => setPage((p) => Math.max(1, p - 1));
//   const gotoNext = () => setPage((p) => Math.min(totalPages, p + 1));

//   const formatRoles = (rArr) => (Array.isArray(rArr) ? rArr.join(", ") : rArr || "-");

//   return (
//     <AdminLayout>
//       {/*  Main Page Container — full width, no cutoffs */}
//       <div className="min-h-screen pb-12 pt-10 text-[#111827] px-4 md:px-6 overflow-x-auto">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-6 gap-4">
//           <div>
//             <h1 className="text-3xl font-bold">User Management</h1>
//             <p className="text-gray-500 mt-1">
//               Manage registered users — customers, sellers and admins.
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <button
//               onClick={fetchInitial}
//               className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-2 rounded-md shadow-sm hover:shadow-md transition text-sm"
//               title="Refresh users"
//             >
//               <RefreshCw size={16} /> Refresh
//             </button>

//             <button
//               onClick={() => setFiltersOpen((s) => !s)}
//               className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition ${
//                 nameQuery || roleFilter
//                   ? "bg-[#6C63FF] text-white"
//                   : "bg-white border border-gray-200 text-gray-700"
//               }`}
//             >
//               <Filter size={16} /> Filters
//             </button>
//           </div>
//         </div>

//         {/* Summary Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
//           <SummaryCard
//             icon={<UsersIcon size={20} />}
//             title="Total Users"
//             count={totalUsers}
//             color="bg-[#6C63FF]"
//           />
//           <SummaryCard
//             icon={<UserCheck size={20} />}
//             title="Customers"
//             count={totalCustomers}
//             color="bg-[#4ADE80]"
//           />
//           <SummaryCard
//             icon={<User size={20} />}
//             title="Sellers"
//             count={totalSellers}
//             color="bg-[#F59E0B]"
//           />
//         </div>

//         {/*  Table Section — properly scrollable & full width */}
//         <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-gray-200 p-3 md:p-4 mt-4">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <h2 className="text-lg font-semibold">All Users</h2>
//               <p className="text-sm text-gray-500">
//                 List of registered users (search or filter on the right).
//               </p>
//             </div>
//             <div className="text-sm text-gray-500 whitespace-nowrap">
//               Showing <span className="font-medium">{filtered.length}</span> users
//             </div>
//           </div>

//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <Th>Full Name</Th>
//                 <Th>Email</Th>
//                 <Th>Roles</Th>
//                 <Th>Seller Name</Th>
//                 <Th>Address</Th>
//                 <Th>Username</Th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-100">
//               {loading ? (
//                 <tr>
//                   <td colSpan={6} className="p-6 text-center text-gray-500 animate-pulse">
//                     Loading users...
//                   </td>
//                 </tr>
//               ) : currentPageData.length === 0 ? (
//                 <tr>
//                   <td colSpan={6} className="p-6 text-center text-gray-500">
//                     No users found.
//                   </td>
//                 </tr>
//               ) : (
//                 currentPageData.map((u) => (
//                   <tr key={u.id} className="hover:bg-[#F9FAFB] transition">
//                     <Td>{u.fullName || "-"}</Td>
//                     <Td>{u.email || "-"}</Td>
//                     <Td>{formatRoles(u.roles)}</Td>
//                     <Td>{u.sellerName || "-"}</Td>
//                     <Td>{u.address || "-"}</Td>
//                     <Td>{u.userName || "-"}</Td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         <div className="mt-4 flex items-center justify-between">
//           <div className="text-sm text-gray-600">
//             Page {page} of {totalPages}
//           </div>
//           <div className="flex items-center gap-2">
//             <button
//               onClick={gotoPrev}
//               disabled={page <= 1}
//               className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-sm hover:shadow-sm disabled:opacity-50"
//             >
//               <ChevronLeft size={16} /> Prev
//             </button>
//             <button
//               onClick={gotoNext}
//               disabled={page >= totalPages}
//               className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-sm hover:shadow-sm disabled:opacity-50"
//             >
//               Next <ChevronRight size={16} />
//             </button>
//           </div>
//         </div>

//         {/* Filters Panel (Right Side) */}
//         {filtersOpen && (
//           <div
//             className="fixed inset-0 bg-black/40 z-40 lg:hidden"
//             onClick={() => setFiltersOpen(false)}
//           />
//         )}

//         <aside
//           className={`fixed top-28 right-6 z-50 w-[320px] max-h-[70vh] overflow-auto bg-white rounded-xl shadow-lg border border-gray-200 p-4 transition-transform duration-300 ${
//             filtersOpen ? "translate-x-0" : "translate-x-[420px]"
//           } hidden lg:block`}
//         >
//           <div className="flex items-center justify-between mb-3">
//             <h3 className="text-lg font-semibold">Filters</h3>
//             <button onClick={() => setFiltersOpen(false)} className="text-gray-500 hover:text-gray-800">
//               <X size={18} />
//             </button>
//           </div>

//           <div className="space-y-3">
//             {/* Search Filter */}
//             <div>
//               <label className="text-sm text-gray-600">Search by Name</label>
//               <div className="mt-2 flex gap-2">
//                 <input
//                   value={nameQuery}
//                   onChange={(e) => setNameQuery(e.target.value)}
//                   placeholder="Type full name and press Search"
//                   className="flex-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
//                 />
//                 <button
//                   onClick={handleSearchByName}
//                   className="px-3 py-2 rounded-md bg-[#6C63FF] text-white hover:bg-[#5a54e0] transition"
//                 >
//                   {searching ? "..." : "Search"}
//                 </button>
//               </div>
//               <p className="text-xs text-gray-400 mt-1">
//                 Search hits server-side endpoint and updates the list.
//               </p>
//             </div>

//             {/* Role Filter */}
//             <div>
//               <label className="text-sm text-gray-600">Role</label>
//               <select
//                 value={roleFilter}
//                 onChange={(e) => {
//                   setRoleFilter(e.target.value);
//                   setPage(1);
//                 }}
//                 className="mt-2 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
//               >
//                 <option value="">All Roles</option>
//                 {roles.map((r) => (
//                   <option key={r} value={r}>
//                     {r}
//                   </option>
//                 ))}
//                 {!roles.length && (
//                   <>
//                     <option value="Customer">Customer</option>
//                     <option value="Seller">Seller</option>
//                     <option value="Admin">Admin</option>
//                   </>
//                 )}
//               </select>
//             </div>

//             {/* Apply/Clear Buttons */}
//             <div className="flex items-center gap-2 mt-3">
//               <button
//                 onClick={() => {
//                   setFiltersOpen(false);
//                   setPage(1);
//                 }}
//                 className="flex-1 px-3 py-2 rounded-md bg-[#6C63FF] text-white hover:bg-[#5a54e0] transition"
//               >
//                 Apply
//               </button>
//               <button
//                 onClick={() => {
//                   setNameQuery("");
//                   setRoleFilter("");
//                   fetchInitial();
//                   setPage(1);
//                 }}
//                 className="px-3 py-2 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
//               >
//                 Clear
//               </button>
//             </div>
//           </div>
//         </aside>

//         {/* Mobile filter toggle */}
//         <div className="fixed bottom-4 right-4 z-50 lg:hidden">
//           <button
//             onClick={() => setFiltersOpen((s) => !s)}
//             className={`flex items-center gap-2 px-3 py-2 rounded-full shadow-md text-sm ${
//               nameQuery || roleFilter
//                 ? "bg-[#6C63FF] text-white"
//                 : "bg-white border border-gray-200 text-gray-700"
//             }`}
//             title="Toggle Filters"
//           >
//             <Filter size={16} />
//             Filters
//           </button>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// }

// /* Small helper components for neatness */
// const Th = ({ children }) => (
//   <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
//     {children}
//   </th>
// );

// const Td = ({ children }) => (
//   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{children}</td>
// );

// const SummaryCard = ({ icon, title, count, color }) => (
//   <div className="bg-white rounded-2xl shadow-md p-4 flex items-center gap-4 border border-gray-100">
//     <div className={`p-3 rounded-lg ${color} text-white`}>{icon}</div>
//     <div>
//       <div className="text-sm text-gray-500">{title}</div>
//       <div className="text-xl font-semibold text-gray-900 mt-1">{count}</div>
//     </div>
//   </div>
// );

// src/pages/Admin/UserManagement.jsx
import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";
import {
  Users as UsersIcon,
  UserCheck,
  User,
  RefreshCw,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Filters
  const [nameQuery, setNameQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [searching, setSearching] = useState(false);

  useEffect(() => {
    fetchInitial();
  }, []);

  const fetchInitial = async () => {
    try {
      setLoading(true);
      const [usersRes, rolesRes] = await Promise.all([
        api.get("/auth/all-users"),
        api.get("/auth/roles"),
      ]);
      setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
      setRoles(Array.isArray(rolesRes.data) ? rolesRes.data : []);
    } catch (err) {
      console.error("Failed to load users or roles:", err);
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleSearchByName = async () => {
    const q = nameQuery.trim();
    if (!q) {
      await fetchInitial();
      return;
    }
    try {
      setSearching(true);
      const res = await api.get(`/auth/users/search?name=${encodeURIComponent(q)}`);
      setUsers(Array.isArray(res.data) ? res.data : []);
      setPage(1);
      setFiltersOpen(false);
    } catch (err) {
      console.error("Search users error:", err);
      toast.error("No users found or search failed");
    } finally {
      setSearching(false);
    }
  };

  const filtered = useMemo(() => {
    let arr = users || [];
    if (roleFilter) {
      const rf = roleFilter.toLowerCase();
      arr = arr.filter((u) =>
        (u.roles || []).some((r) => (r || "").toLowerCase() === rf)
      );
    }
    return arr;
  }, [users, roleFilter]);

  const totalUsers = users.length;
  const totalCustomers = users.filter((u) => (u.roles || []).includes("Customer")).length;
  const totalSellers = users.filter((u) => (u.roles || []).includes("Seller")).length;

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPageData = filtered.slice((page - 1) * pageSize, page * pageSize);

  const gotoPrev = () => setPage((p) => Math.max(1, p - 1));
  const gotoNext = () => setPage((p) => Math.min(totalPages, p + 1));

  const formatRoles = (rArr) => (Array.isArray(rArr) ? rArr.join(", ") : rArr || "-");

  return (
    <AdminLayout>
      {/** IMPORTANT: add right padding on large screens so the fixed right filter panel doesn't overlap content */}
      <div className="text-[#1F2937] px-6 pt-8 pb-12 pr-0 lg:pr-[380px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">User Management</h1>
            <p className="text-gray-500 text-sm mt-1">
              Manage registered users — customers, sellers and admins.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchInitial}
              className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-2 rounded-md shadow-sm hover:shadow-md transition text-sm"
              title="Refresh users"
            >
              <RefreshCw size={16} /> Refresh
            </button>

            <button
              onClick={() => setFiltersOpen((s) => !s)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition ${
                nameQuery || roleFilter
                  ? "bg-[#6C63FF] text-white"
                  : "bg-white border border-gray-200 text-gray-700"
              }`}
            >
              <Filter size={16} /> Filters
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <SummaryCard
            icon={<UsersIcon size={20} />}
            title="Total Users"
            count={totalUsers}
            color="bg-[#6C63FF]"
          />
          <SummaryCard
            icon={<UserCheck size={20} />}
            title="Customers"
            count={totalCustomers}
            color="bg-[#4ADE80]"
          />
          <SummaryCard
            icon={<User size={20} />}
            title="Sellers"
            count={totalSellers}
            color="bg-[#F59E0B]"
          />
        </div>

        {/** Table container: centered, with horizontal scroll if needed.
            mx-auto + max-w keeps it visually centered; pr on parent prevents overlay. */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden mx-auto max-w-[95%]">
          {loading ? (
            <div className="min-h-[220px] flex items-center justify-center">
              <p className="text-gray-500 animate-pulse">Loading users...</p>
            </div>
          ) : currentPageData.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No users found.</div>
          ) : (
            <div className="overflow-x-auto">
              {/* table has a reasonable min width so columns don't squish; horizontal scroll will appear */}
              <table className="min-w-[900px] w-full table-auto divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    {[
                      "Full Name",
                      "Email",
                      "Roles",
                      "Seller Name",
                      "Address",
                      "Username",
                    ].map((header) => (
                      <th
                        key={header}
                        className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="bg-white divide-y divide-gray-100">
                  {currentPageData.map((u) => (
                    <tr key={u.id} className="hover:bg-[#F9FAFB] transition">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                        {u.fullName || "-"}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                        {u.email || "-"}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {formatRoles(u.roles)}
                      </td>

                      {/* Seller Name: shorter width + truncate to prevent expanding table */}
                      <td className="px-6 py-4 text-sm text-gray-800 max-w-[180px] truncate">
                        {u.sellerName || "-"}
                      </td>

                      {/* Address: can be long — truncate */}
                      <td className="px-6 py-4 text-sm text-gray-800 max-w-[220px] truncate">
                        {u.address || "-"}
                      </td>

                      {/* Username: important to be visible but truncated if too long */}
                      <td className="px-6 py-4 text-sm text-gray-700 max-w-[160px] truncate">
                        {u.userName || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination: centered and kept inside the safe max-width so buttons are not hidden */}
        <div className="mt-4 flex items-center justify-between mx-auto max-w-[95%]">
          <div className="text-sm text-gray-600">
            Page {page} of {totalPages}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={gotoPrev}
              disabled={page <= 1}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-sm hover:shadow-sm disabled:opacity-50"
            >
              <ChevronLeft size={16} /> Prev
            </button>
            <button
              onClick={gotoNext}
              disabled={page >= totalPages}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-sm hover:shadow-sm disabled:opacity-50"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Right Filter Panel (unchanged) */}
        {filtersOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={() => setFiltersOpen(false)}
          />
        )}

        <aside
          className={`fixed top-28 right-6 z-50 w-[320px] max-h-[70vh] overflow-auto bg-white rounded-xl shadow-lg border border-gray-200 p-4 transition-transform duration-300 ${
            filtersOpen ? "translate-x-0" : "translate-x-[420px]"
          } hidden lg:block`}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Filters</h3>
            <button onClick={() => setFiltersOpen(false)} className="text-gray-500 hover:text-gray-800">
              <X size={18} />
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600">Search by Name</label>
              <div className="mt-2 flex gap-2">
                <input
                  value={nameQuery}
                  onChange={(e) => setNameQuery(e.target.value)}
                  placeholder="Type full name and press Search"
                  className="flex-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
                />
                <button
                  onClick={handleSearchByName}
                  className="px-3 py-2 rounded-md bg-[#6C63FF] text-white hover:bg-[#5a54e0] transition"
                >
                  {searching ? "..." : "Search"}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600">Role</label>
              <select
                value={roleFilter}
                onChange={(e) => {
                  setRoleFilter(e.target.value);
                  setPage(1);
                }}
                className="mt-2 w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#6C63FF] focus:outline-none"
              >
                <option value="">All Roles</option>
                {roles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
                {!roles.length && (
                  <>
                    <option value="Customer">Customer</option>
                    <option value="Seller">Seller</option>
                    <option value="Admin">Admin</option>
                  </>
                )}
              </select>
            </div>

            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={() => {
                  setFiltersOpen(false);
                  setPage(1);
                }}
                className="flex-1 px-3 py-2 rounded-md bg-[#6C63FF] text-white hover:bg-[#5a54e0] transition"
              >
                Apply
              </button>
              <button
                onClick={() => {
                  setNameQuery("");
                  setRoleFilter("");
                  fetchInitial();
                  setPage(1);
                }}
                className="px-3 py-2 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
              >
                Clear
              </button>
            </div>
          </div>
        </aside>
      </div>
    </AdminLayout>
  );
}

/* Helper Components */
const SummaryCard = ({ icon, title, count, color }) => (
  <div className="bg-white rounded-2xl shadow-md p-4 flex items-center gap-4 border border-gray-100">
    <div className={`p-3 rounded-lg ${color} text-white`}>{icon}</div>
    <div>
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-xl font-semibold text-gray-900 mt-1">{count}</div>
    </div>
  </div>
);
