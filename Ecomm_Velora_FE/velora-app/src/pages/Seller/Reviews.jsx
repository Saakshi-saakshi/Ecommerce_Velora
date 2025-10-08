import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import { toast } from "react-toastify";
import SellerHeader from "../../components/seller/SellerHeader";

function SellerReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await api.get("/Review/seller");
        setReviews(res.data || []);
      } catch (err) {
        console.error("Error fetching seller reviews:", err);
        toast.error("Failed to load reviews");
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const renderStars = (rating) => {
    return (
      <div className="flex justify-center">
        {[1, 2, 3, 4, 5].map((num) => (
          <span
            key={num}
            className={`text-lg ${
              num <= rating ? "text-yellow-400" : "text-gray-300"
            }`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <p className="text-gray-500 text-lg animate-pulse">
          Loading reviews...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-16 px-6 sm:px-10">
      <SellerHeader />

      {/* ===== HEADER ===== */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">
          Product Reviews
        </h1>
      </div>

      {/* ===== REVIEWS TABLE ===== */}
      {reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20">
          <p className="text-gray-500 text-lg">
            No reviews found for your products yet 😔
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-2xl shadow-md hover:shadow-[0_0_20px_#60CCF8] transition-all duration-300">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-[#60CCF8] text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                  Product Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                  Customer Name
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                  Comment
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {reviews.map((review) => (
                <tr
                  key={review.reviewId}
                  className="hover:bg-[#f0faff] transition-all duration-200"
                >
                  <td className="px-6 py-4 text-gray-800 font-medium">
                    {review.productName || "N/A"}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {review.customerName || "Unknown"}
                  </td>
                  <td className="px-6 py-4">{renderStars(review.rating)}</td>
                  <td className="px-6 py-4 text-gray-600">{review.comment}</td>
                  <td className="px-6 py-4 text-gray-500 text-sm text-center">
                    {new Date(review.createdAt).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default SellerReviews;
