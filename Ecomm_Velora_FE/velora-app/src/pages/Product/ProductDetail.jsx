// //soft del 
// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../../api/axiosInstance";
// import { toast } from "react-toastify";
// import { useCart } from "../../context/CartContext";

// function ProductDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { refreshCartCount } = useCart(); // ✅ instantly update cart count
//   const [product, setProduct] = useState(null);
//   const [quantity, setQuantity] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [added, setAdded] = useState(false);
//   const [notFound, setNotFound] = useState(false); // ✅ NEW state for deleted/unavailable products

//   useEffect(() => {
//     api
//       .get(`/Product/${id}`)
//       .then((res) => setProduct(res.data))
//       .catch((err) => {
//         console.error("Error fetching product:", err);
//         if (err.response?.status === 404) {
//           setNotFound(true); // ✅ mark product as deleted/unavailable
//         }
//       });
//   }, [id]);

//   const handleAddToCart = async () => {
//     if (!product || product.isOutOfStock) return;

//     try {
//       setLoading(true);
//       await api.post("/Cart/add", {
//         productId: product.productId,
//         quantity,
//       });
//       toast.success("Product added to cart!");
//       await refreshCartCount(); // ✅ ensures header updates instantly
//       window.dispatchEvent(new Event("cartUpdated")); // 🔥 force Header refresh instantly
//       setAdded(true);
//     } catch (err) {
//       const message =
//         err.response?.data?.message || "Failed to add to cart. Please login.";
//       toast.error(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBuyNow = async () => {
//     if (product.isOutOfStock) {
//       toast.warning("This product is out of stock.");
//       return;
//     }
//     await refreshCartCount(); // ✅ ensures checkout has latest data
//     window.dispatchEvent(new Event("cartUpdated")); // 🔥 sync cart before navigating
//     toast.info("Redirecting to checkout...");
//     navigate("/checkout");
//   };

//   const increaseQuantity = () => {
//     if (quantity < product.stock) setQuantity((prev) => prev + 1);
//     else toast.warning(`Only ${product.stock} items available in stock.`);
//   };

//   const decreaseQuantity = () =>
//     setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

//   // ✅ NEW: Handle deleted/inactive product case
//   if (notFound) {
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <p className="text-gray-500 text-lg">
//           This product is no longer available.
//         </p>
//       </div>
//     );
//   }

//   if (!product)
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <p className="text-gray-500 text-lg">Loading...</p>
//       </div>
//     );

//   return (
//     <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
//       <div className="flex flex-col lg:flex-row gap-10 bg-white p-6 rounded-2xl shadow-md">
//         {/* Product Image */}
//         <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-2xl overflow-hidden relative">
//           {product.isOutOfStock && (
//             <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
//               Out of Stock
//             </span>
//           )}
//           {product.imageUrl ? (
//             <img
//               src={product.imageUrl}
//               alt={product.name}
//               className="w-full max-w-md h-96 object-contain"
//             />
//           ) : (
//             <div className="text-gray-500 text-sm">No Image Available</div>
//           )}
//         </div>

//         {/* Product Details */}
//         <div className="flex-1 space-y-4">
//           <h1 className="text-3xl font-bold">{product.name}</h1>
//           <p className="text-[#ff823a] text-2xl font-semibold">₹{product.price}</p>
//           <p className="text-gray-600">{product.description}</p>

//           {/* Quantity Selector */}
//           {!product.isOutOfStock && (
//             <div className="flex items-center space-x-4 mt-6">
//               <span className="text-gray-600 font-medium">Quantity:</span>
//               <div className="flex items-center border rounded-lg">
//                 <button onClick={decreaseQuantity} className="px-3 py-1 text-lg font-bold hover:bg-gray-200">
//                   -
//                 </button>
//                 <span className="px-4 py-1">{quantity}</span>
//                 <button onClick={increaseQuantity} className="px-3 py-1 text-lg font-bold hover:bg-gray-200">
//                   +
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4 mt-6">
//             <button
//               onClick={handleAddToCart}
//               disabled={loading || product.isOutOfStock}
//               className={`flex-1 py-3 rounded-lg text-white font-medium transition ${
//                 added
//                   ? "bg-[#ff823a] hover:bg-orange-600"
//                   : "bg-black hover:bg-[#ff823a]"
//               } disabled:opacity-50`}
//             >
//               {loading ? "Adding..." : added ? "Added to Cart" : "Add to Cart"}
//             </button>

//             <button
//               onClick={handleBuyNow}
//               disabled={product.isOutOfStock}
//               className="flex-1 py-3 rounded-lg border border-[#ff823a] text-[#ff823a] hover:bg-[#ff823a] hover:text-white transition disabled:opacity-50"
//             >
//               Buy Now
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductDetail;

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import {
  getReviewsByProduct,
  addReview,
  updateReview,
  deleteReview,
} from "../../api/reviewApi";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshCartCount } = useCart();
  const { isAuthenticated, roles, username, userProfile } = useAuth();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const [notFound, setNotFound] = useState(false);

  // ✅ Review states
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [editingReview, setEditingReview] = useState(null);
  const [reviewLoading, setReviewLoading] = useState(false);

  // ✅ Scroll to reviews if navigated via #reviews
  useEffect(() => {
    if (window.location.hash === "#reviews") {
      setTimeout(() => {
        document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  }, []);

  // ✅ Fetch product
  useEffect(() => {
    api
      .get(`/Product/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => {
        console.error("Error fetching product:", err);
        if (err.response?.status === 404) {
          setNotFound(true);
        }
      });
  }, [id]);

  // ✅ Fetch reviews
  useEffect(() => {
    if (id) {
      getReviewsByProduct(id)
        .then((data) => setReviews(data))
        .catch(() => setReviews([]));
    }
  }, [id]);

  const handleAddToCart = async () => {
    if (!product || product.isOutOfStock) return;
    try {
      setLoading(true);
      await api.post("/Cart/add", {
        productId: product.productId,
        quantity,
      });
      toast.success("Product added to cart!");
      await refreshCartCount();
      window.dispatchEvent(new Event("cartUpdated"));
      setAdded(true);
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to add to cart. Please login.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleBuyNow = async () => {
    if (product.isOutOfStock) {
      toast.warning("This product is out of stock.");
      return;
    }
    await refreshCartCount();
    window.dispatchEvent(new Event("cartUpdated"));
    toast.info("Redirecting to checkout...");
    navigate("/checkout");
  };

  const increaseQuantity = () => {
    if (quantity < product.stock) setQuantity((prev) => prev + 1);
    else toast.warning(`Only ${product.stock} items available in stock.`);
  };

  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  // ✅ Add or Update Review
  const handleSubmitReview = async () => {
    if (!rating) {
      toast.warning("Please select a star rating.");
      return;
    }
    if (!comment.trim()) {
      toast.warning("Please write a comment.");
      return;
    }

    try {
      setReviewLoading(true);
      if (editingReview) {
        await updateReview(editingReview.reviewId, {
          rating,
          comment,
          productId: id,
        });
        toast.success("Review updated successfully!");
      } else {
        await addReview({
          rating,
          comment,
          productId: id,
        });
        toast.success("Review added successfully!");
      }
      const refreshed = await getReviewsByProduct(id);
      setReviews(refreshed);
      setEditingReview(null);
      setRating(0);
      setComment("");
    } catch (err) {
      toast.error("Failed to submit review.");
    } finally {
      setReviewLoading(false);
    }
  };

  // ✅ Delete Review
  const handleDeleteReview = async (reviewId, reviewUserId) => {
    if (reviewUserId !== userProfile?.id) {
      toast.warning("You can only delete your own review.");
      return;
    }

    try {
      await deleteReview(reviewId);
      toast.success("Review deleted successfully!");
      const refreshed = await getReviewsByProduct(id);
      setReviews(refreshed);
    } catch {
      toast.error("Failed to delete review.");
    }
  };

  // ✅ Edit Review
  const handleEditReview = (rev) => {
    if (rev.userId !== userProfile?.id) {
      toast.warning("You can only edit your own review.");
      return;
    }
    setEditingReview(rev);
    setRating(rev.rating);
    setComment(rev.comment);
  };

  // ✅ Render Stars
  const renderStars = (selected = 0, interactive = false, onSelect) => (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          onClick={() => interactive && onSelect && onSelect(star)}
          xmlns="http://www.w3.org/2000/svg"
          fill={star <= selected ? "#facc15" : "none"}
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke={star <= selected ? "#facc15" : "#d1d5db"}
          className={`w-6 h-6 ${
            interactive ? "cursor-pointer hover:scale-110 transition" : ""
          }`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442a.563.563 0 01.32.986l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.563.563 0 01-.84.61L12 17.347l-4.016 2.97a.563.563 0 01-.84-.61l1.285-5.385a.563.563 0 00-.182-.557L4.043 10.383a.563.563 0 01.32-.986l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
          />
        </svg>
      ))}
    </div>
  );

  if (notFound)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500 text-lg">
          This product is no longer available.
        </p>
      </div>
    );

  if (!product)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
      {/* Product Details Section */}
      <div className="flex flex-col lg:flex-row gap-10 bg-white p-6 rounded-2xl shadow-md">
        <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-2xl overflow-hidden relative">
          {product.isOutOfStock && (
            <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
              Out of Stock
            </span>
          )}
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full max-w-md h-96 object-contain"
            />
          ) : (
            <div className="text-gray-500 text-sm">No Image Available</div>
          )}
        </div>

        <div className="flex-1 space-y-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>

          {reviews.length > 0 && (
            <div className="flex items-center space-x-2">
              {renderStars(Math.round(avgRating), false)}
              <span className="text-gray-600 text-sm">
                {avgRating} ({reviews.length} Reviews)
              </span>
            </div>
          )}

          <p className="text-[#ff823a] text-2xl font-semibold">
            ₹{product.price}
          </p>
          <p className="text-gray-600">{product.description}</p>

          {!product.isOutOfStock && (
            <div className="flex items-center space-x-4 mt-6">
              <span className="text-gray-600 font-medium">Quantity:</span>
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={decreaseQuantity}
                  className="px-3 py-1 text-lg font-bold hover:bg-gray-200"
                >
                  -
                </button>
                <span className="px-4 py-1">{quantity}</span>
                <button
                  onClick={increaseQuantity}
                  className="px-3 py-1 text-lg font-bold hover:bg-gray-200"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button
              onClick={handleAddToCart}
              disabled={loading || product.isOutOfStock}
              className={`flex-1 py-3 rounded-lg text-white font-medium transition ${
                added
                  ? "bg-[#ff823a] hover:bg-orange-600"
                  : "bg-black hover:bg-[#ff823a]"
              } disabled:opacity-50`}
            >
              {loading ? "Adding..." : added ? "Added to Cart" : "Add to Cart"}
            </button>

            <button
              onClick={handleBuyNow}
              disabled={product.isOutOfStock}
              className="flex-1 py-3 rounded-lg border border-[#ff823a] text-[#ff823a] hover:bg-[#ff823a] hover:text-white transition disabled:opacity-50"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div id="reviews" className="mt-12 bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>

        {isAuthenticated && roles.includes("Customer") ? (
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-2">
              {editingReview ? "Edit Your Review" : "Write a Review"}
            </h3>
            <div className="flex flex-col space-y-4">
              {renderStars(rating, true, setRating)}
              <textarea
                className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-[#ff823a] outline-none"
                rows="3"
                placeholder="Share your experience with this product..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              ></textarea>

              <div className="flex items-center gap-4">
                <button
                  onClick={handleSubmitReview}
                  disabled={reviewLoading}
                  className="bg-[#ff823a] hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition disabled:opacity-50"
                >
                  {reviewLoading
                    ? "Submitting..."
                    : editingReview
                    ? "Update Review"
                    : "Submit Review"}
                </button>

                {(rating > 0 || comment.trim() || editingReview) && (
                  <button
                    onClick={() => {
                      setEditingReview(null);
                      setRating(0);
                      setComment("");
                    }}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded-lg transition"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-500 mb-8">
            Please login as a customer to write a review.
          </p>
        )}

        {reviews.length > 0 ? (
          <div className="space-y-6">
            {reviews.map((rev) => (
              <div
                key={rev.reviewId}
                className="border rounded-lg p-4 bg-gray-50 shadow-sm"
              >
                <div className="flex justify-between items-start mb-2">
                  {renderStars(rev.rating)}
                  <div className="space-x-2">
                    <button
                      onClick={() => handleEditReview(rev)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() =>
                        handleDeleteReview(rev.reviewId, rev.userId)
                      }
                      className="text-red-500 hover:underline text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-gray-800 mb-1">{rev.comment}</p>
                <p className="text-gray-500 text-sm">
                  — {rev.customerName || "Anonymous"} |{" "}
                  {new Date(rev.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No reviews yet for this product.</p>
        )}
      </div>
    </div>
  );
}

export default ProductDetail;
