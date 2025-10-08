//using E_Commerce.Models;

//namespace E_Commerce.Repositories.Interfaces
//{
//    public interface IReviewRepository
//    {
//        //  Get all reviews
//        Task<IEnumerable<Review>> GetAllReviewsAsync();

//        //  Get reviews by product
//        Task<IEnumerable<Review>> GetReviewsByProductAsync(int productId);

//        //  Get review by Id
//        Task<Review?> GetReviewByIdAsync(int reviewId);

//        //  Add review
//        Task<Review> AddReviewAsync(string userId, Review review);

//        //  Update review
//        Task<bool> UpdateReviewAsync(string userId, int reviewId, string comment, int rating);

//        //  Delete review
//        Task<bool> DeleteReviewAsync(string userId, int reviewId, bool isAdmin);

//        // Get all reviews for products owned by a seller
//        Task<IEnumerable<Review>> GetReviewsBySellerAsync(string sellerId);
//    }
//}

using E_Commerce.Models;

namespace E_Commerce.Repositories.Interfaces
{
    public interface IReviewRepository
    {
        // Get all reviews
        Task<IEnumerable<Review>> GetAllReviewsAsync();

        // Get reviews by product
        Task<IEnumerable<Review>> GetReviewsByProductAsync(int productId);

        // ✅ New: Get reviews for seller's products
        Task<IEnumerable<Review>> GetReviewsForSellerAsync(string sellerId);

        // Get review by Id
        Task<Review?> GetReviewByIdAsync(int reviewId);

        // Add review
        Task<Review> AddReviewAsync(string userId, Review review);

        // Update review
        Task<bool> UpdateReviewAsync(string userId, int reviewId, string comment, int rating);

        // Delete review
        Task<bool> DeleteReviewAsync(string userId, int reviewId, bool isAdmin);
    }
}
