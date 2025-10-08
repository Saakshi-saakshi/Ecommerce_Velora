// import AdminSidebar from "../components/admin/AdminSidebar";

// export default function AdminLayout({ children }) {
//   return (
//     <div className="flex bg-[#F4F5FA] min-h-screen">
//       {/* ===== Sidebar ===== */}
//       <AdminSidebar />

//       {/* ===== Main Content ===== */}
//       <main className="flex-1 ml-20 md:ml-64 p-6 transition-all duration-300">
//         <div className="max-w-7xl mx-auto">{children}</div>
//       </main>
//     </div>
//   );
// }

// import AdminSidebar from "../components/admin/AdminSidebar";

// export default function AdminLayout({ children }) {
//   return (
//     <div className="flex bg-[#F4F5FA] min-h-screen">
//       {/* ===== Sidebar ===== */}
//       <AdminSidebar />

//       {/* ===== Main Content ===== */}
//       <main className="flex-1 ml-20 md:ml-64 p-6 transition-all duration-300">
//         <div className="max-w-7xl mx-auto">{children}</div>
//       </main>
//     </div>
//   );
// }/
import AdminSidebar from "../components/admin/AdminSidebar";

export default function AdminLayout({ children }) {
  return (
    <div className="flex bg-[#F4F5FA] min-h-screen">
      {/* ===== Sidebar ===== */}
      <AdminSidebar />

      {/* ===== Main Content ===== */}
      <main className="flex-1 ml-20 md:ml-64 p-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}

