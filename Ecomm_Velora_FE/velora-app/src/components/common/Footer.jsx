// function Footer() {
//   return (
//     <footer className="bg-gray-900 text-gray-300 mt-16">
//       <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
//         {/* Brand */}
//         <div>
//           <h2 className="text-2xl font-bold text-white mb-3">
//             <span className="text-[#ff823a]">Velora</span>
//           </h2>
//           <p className="text-sm leading-relaxed">
//             Discover amazing products and shop with confidence. 
//             Bringing you quality and convenience at your fingertips.
//           </p>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <h3 className="text-white font-semibold mb-3">Quick Links</h3>
//           <ul className="space-y-2 text-sm">
//             <li><a href="/" className="hover:text-[#ff823a]">Home</a></li>
//             <li><a href="/products" className="hover:text-[#ff823a]">Products</a></li>
//             <li><a href="/about" className="hover:text-[#ff823a]">About Us</a></li>
//           </ul>
//         </div>

//         {/* Contact Info */}
//         <div>
//           <h3 className="text-white font-semibold mb-3">Contact Us</h3>
//           <ul className="text-sm space-y-2">
//             <li>Email: <a href="mailto:support@velora.com" className="hover:text-[#ff823a]">support@velora.com</a></li>
//             <li>Phone: +91 98765 43210</li>
//             <li>Location: Bangalore, India</li>
//           </ul>
//         </div>
//       </div>

//       <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
//         © {new Date().getFullYear()} <span className="text-[#ff823a] font-semibold">Velora</span>. All rights reserved.
//       </div>
//     </footer>
//   );
// }

// export default Footer;

import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-y-12 sm:gap-x-12">
        {/* Brand */}
        <div className="flex-1 max-w-md">
          <h2 className="text-2xl font-bold text-white mb-4">
            <span className="text-[#ff823a]">Velora</span>
          </h2>
          <p className="text-sm leading-relaxed text-justify">
            Discover amazing products and shop with confidence. Bringing you
            quality and convenience at your fingertips. Our mission is to make
            shopping easy, enjoyable, and reliable — giving you the best value
            for every purchase you make. Experience hassle-free shopping and
            explore a wide range of curated collections.
          </p>
        </div>

        {/* Quick Links */}
        <div className="w-40">
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-[#ff823a] transition-colors">
                Home
              </a>
            </li>
            <li>
              <a
                href="/products"
                className="hover:text-[#ff823a] transition-colors"
              >
                Products
              </a>
            </li>
            <li>
              <a
                href="/about"
                className="hover:text-[#ff823a] transition-colors"
              >
                About Us
              </a>
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div className="w-40">
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-[#ff823a] transition-colors"
            >
              <FaFacebookF className="text-white" />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-[#ff823a] transition-colors"
            >
              <FaInstagram className="text-white" />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-[#ff823a] transition-colors"
            >
              <FaTwitter className="text-white" />
            </a>
          </div>
        </div>

        {/* Contact Info */}
        <div className="w-56">
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <ul className="text-sm space-y-2">
            <li>
              Email:{" "}
              <a
                href="mailto:support@velora.com"
                className="hover:text-[#ff823a] transition-colors"
              >
                support@velora.com
              </a>
            </li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: Bangalore, India</li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 text-center py-5 text-sm text-gray-400">
        © {new Date().getFullYear()}{" "}
        <span className="text-[#ff823a] font-semibold">Velora</span>. All rights
        reserved.
      </div>
    </footer>
  );
}

export default Footer;

