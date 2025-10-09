// // // src/layouts/CustomerLayout.jsx
// // import Header from "../components/Header";
// // import { Outlet } from "react-router-dom";

// // /**
// //  * CustomerLayout ensures that the Header stays visible
// //  * across all customer-facing pages (even for guests).
// //  * Pages are rendered inside the <Outlet />.
// //  */
// // export default function CustomerLayout() {
// //   return (
// //     <>
// //       {/* Fixed Header */}
// //       <Header />

// //       {/* Add top padding so content isn't hidden behind the fixed header */}
// //       <main className="pt-16 min-h-screen bg-gray-50">
// //         <Outlet />
// //       </main>
// //     </>
// //   );
// // }

// // src/layouts/CustomerLayout.jsx
// import Header from "../components/common/Header"; // ✅ correct import path
// import { Outlet } from "react-router-dom";

// export default function CustomerLayout() {
//   return (
//     <>
//       {/* Fixed header visible across all customer pages */}
//       <Header />

//       {/* Padding so page content isn't hidden behind fixed header */}
//       <main className="pt-16 min-h-screen bg-gray-50">
//         <Outlet />
//       </main>
//     </>
//   );
// }
