// import { useEffect, useState } from "react";
// import api from "../../api/axiosInstance";
// import { toast } from "react-toastify";
// import AdminLayout from "../../layouts/AdminLayout";
// import { Pencil, Trash2, PlusCircle } from "lucide-react";

// function CategoryManagement() {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [newCategory, setNewCategory] = useState("");
//   const [editingCategory, setEditingCategory] = useState(null);
//   const [editName, setEditName] = useState("");

//   //  Fetch all categories
//   const fetchCategories = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/category");
//       setCategories(res.data || []);
//     } catch (err) {
//       console.error("Error fetching categories:", err);
//       toast.error("Failed to fetch categories");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   //  Add category
//   const handleAddCategory = async (e) => {
//     e.preventDefault();
//     if (!newCategory.trim()) return toast.warning("Enter a category name");
//     try {
//       await api.post("/category", { name: newCategory });
//       toast.success("Category added successfully");
//       setNewCategory("");
//       fetchCategories();
//     } catch (err) {
//       const msg = err.response?.data?.message || "Failed to add category";
//       toast.error(msg);
//     }
//   };

//   //  Edit category
//   const handleEditCategory = async (e) => {
//     e.preventDefault();
//     if (!editName.trim()) return toast.warning("Enter a category name");
//     try {
//       await api.put(`/category/${editingCategory.categoryId}`, { name: editName });
//       toast.success("Category updated successfully");
//       setEditingCategory(null);
//       setEditName("");
//       fetchCategories();
//     } catch (err) {
//       const msg = err.response?.data?.message || "Failed to update category";
//       toast.error(msg);
//     }
//   };

//   //  Delete category
//   const handleDeleteCategory = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this category?")) return;
//     try {
//       await api.delete(`/category/${id}`);
//       toast.success("Category deleted successfully");
//       setCategories((prev) => prev.filter((c) => c.categoryId !== id));
//     } catch (err) {
//       const msg = err.response?.data?.message || "Failed to delete category";
//       toast.error(msg);
//     }
//   };

//   return (
//     <AdminLayout>
//       <div className="text-[#1F2937]">
//         {/* ===== PAGE HEADER ===== */}
//         <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
//           <h1 className="text-2xl font-bold">Category Management</h1>

//           <form
//             onSubmit={handleAddCategory}
//             className="flex items-center gap-3 mt-4 sm:mt-0"
//           >
//             <input
//               type="text"
//               value={newCategory}
//               onChange={(e) => setNewCategory(e.target.value)}
//               placeholder="New Category"
//               className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF]"
//             />
//             <button
//               type="submit"
//               className="flex items-center gap-2 bg-[#6C63FF] text-white px-4 py-2 rounded-lg hover:bg-[#4F46E5] transition"
//             >
//               <PlusCircle size={18} /> Add
//             </button>
//           </form>
//         </div>

//         {/* ===== TABLE ===== */}
//         {loading ? (
//           <div className="flex justify-center items-center min-h-[300px]">
//             <p className="text-gray-500 animate-pulse text-lg">
//               Loading categories...
//             </p>
//           </div>
//         ) : categories.length === 0 ? (
//           <div className="text-center text-gray-500 mt-10 text-lg">
//             No categories found 😔
//           </div>
//         ) : (
//           <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-gray-200">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-[#6C63FF] text-white">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-sm font-semibold tracking-wider">
//                     ID
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold tracking-wider">
//                     Name
//                   </th>
//                   <th className="px-6 py-3 text-center text-sm font-semibold tracking-wider">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-100">
//                 {categories.map((cat) => (
//                   <tr
//                     key={cat.categoryId}
//                     className="hover:bg-[#F9FAFB] transition-all duration-200"
//                   >
//                     <td className="px-6 py-4 text-gray-700">{cat.categoryId}</td>
//                     <td className="px-6 py-4 text-gray-800 font-medium">
//                       {editingCategory?.categoryId === cat.categoryId ? (
//                         <input
//                           type="text"
//                           value={editName}
//                           onChange={(e) => setEditName(e.target.value)}
//                           className="px-2 py-1 border border-gray-300 rounded-md w-48 focus:outline-none focus:ring-2 focus:ring-[#6C63FF]"
//                         />
//                       ) : (
//                         cat.name
//                       )}
//                     </td>
//                     <td className="px-6 py-4 flex justify-center gap-3">
//                       {editingCategory?.categoryId === cat.categoryId ? (
//                         <>
//                           <button
//                             onClick={handleEditCategory}
//                             className="px-3 py-1 bg-[#6C63FF] text-white rounded-md hover:bg-[#4F46E5] transition"
//                           >
//                             Save
//                           </button>
//                           <button
//                             onClick={() => setEditingCategory(null)}
//                             className="px-3 py-1 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition"
//                           >
//                             Cancel
//                           </button>
//                         </>
//                       ) : (
//                         <>
//                           <button
//                             onClick={() => {
//                               setEditingCategory(cat);
//                               setEditName(cat.name);
//                             }}
//                             className="text-[#6C63FF] hover:text-[#4F46E5] transition"
//                             title="Edit"
//                           >
//                             <Pencil size={18} />
//                           </button>
//                           <button
//                             onClick={() => handleDeleteCategory(cat.categoryId)}
//                             className="text-[#DC2626] hover:text-red-700 transition"
//                             title="Delete"
//                           >
//                             <Trash2 size={18} />
//                           </button>
//                         </>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </AdminLayout>
//   );
// }

// export default CategoryManagement;

import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";
import AdminLayout from "../../layouts/AdminLayout";
import { Pencil, Trash2, PlusCircle } from "lucide-react";

function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCategory, setNewCategory] = useState("");
  const [editingCategory, setEditingCategory] = useState(null);
  const [editName, setEditName] = useState("");

  // 🔹 Fetch all categories
  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get("/category");
      setCategories(res.data || []);
    } catch (err) {
      console.error("Error fetching categories:", err);
      toast.error("Failed to fetch categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 🔹 Add category
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return toast.warning("Enter a category name");
    try {
      await api.post("/category", { name: newCategory });
      toast.success("Category added successfully");
      setNewCategory("");
      fetchCategories();
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to add category";
      toast.error(msg);
    }
  };

  // 🔹 Edit category
  const handleEditCategory = async (e) => {
    e.preventDefault();
    if (!editName.trim()) return toast.warning("Enter a category name");
    try {
      await api.put(`/category/${editingCategory.categoryId}`, { name: editName });
      toast.success("Category updated successfully");
      setEditingCategory(null);
      setEditName("");
      fetchCategories();
    } catch (err) {
      // 🟣 Improved error toast
      const msg =
        err.response?.data?.message?.includes("exists")
          ? err.response.data.message
          : "Failed to update category";
      toast.error(msg);
    }
  };

  // 🔹 Delete category
  const handleDeleteCategory = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    try {
      await api.delete(`/category/${id}`);
      toast.success("Category deleted successfully");
      setCategories((prev) => prev.filter((c) => c.categoryId !== id));
    } catch (err) {
      // 🟣 Improved toast for constraint errors
      const backendMsg = err.response?.data?.detail || err.response?.data?.message;

      if (
        backendMsg &&
        (backendMsg.toLowerCase().includes("fk_") ||
          backendMsg.toLowerCase().includes("constraint") ||
          backendMsg.toLowerCase().includes("reference"))
      ) {
        toast.error("Cannot delete category that has products.");
      } else {
        toast.error(backendMsg || "Failed to delete category");
      }
    }
  };

  return (
    <AdminLayout>
      <div className="text-[#1F2937]">
        {/* ===== PAGE HEADER ===== */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Category Management</h1>

          <form
            onSubmit={handleAddCategory}
            className="flex items-center gap-3 mt-4 sm:mt-0"
          >
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="New Category"
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF]"
            />
            <button
              type="submit"
              className="flex items-center gap-2 bg-[#6C63FF] text-white px-4 py-2 rounded-lg hover:bg-[#4F46E5] transition"
            >
              <PlusCircle size={18} /> Add
            </button>
          </form>
        </div>

        {/* ===== TABLE ===== */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[300px]">
            <p className="text-gray-500 animate-pulse text-lg">
              Loading categories...
            </p>
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center text-gray-500 mt-10 text-lg">
            No categories found 😔
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-[#6C63FF] text-white">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {categories.map((cat) => (
                  <tr
                    key={cat.categoryId}
                    className="hover:bg-[#F9FAFB] transition-all duration-200"
                  >
                    <td className="px-6 py-4 text-gray-700">{cat.categoryId}</td>
                    <td className="px-6 py-4 text-gray-800 font-medium">
                      {editingCategory?.categoryId === cat.categoryId ? (
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="px-2 py-1 border border-gray-300 rounded-md w-48 focus:outline-none focus:ring-2 focus:ring-[#6C63FF]"
                        />
                      ) : (
                        cat.name
                      )}
                    </td>
                    <td className="px-6 py-4 flex justify-center gap-3">
                      {editingCategory?.categoryId === cat.categoryId ? (
                        <>
                          <button
                            onClick={handleEditCategory}
                            className="px-3 py-1 bg-[#6C63FF] text-white rounded-md hover:bg-[#4F46E5] transition"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingCategory(null)}
                            className="px-3 py-1 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => {
                              setEditingCategory(cat);
                              setEditName(cat.name);
                            }}
                            className="text-[#6C63FF] hover:text-[#4F46E5] transition"
                            title="Edit"
                          >
                            <Pencil size={18} />
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(cat.categoryId)}
                            className="text-[#DC2626] hover:text-red-700 transition"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default CategoryManagement;

