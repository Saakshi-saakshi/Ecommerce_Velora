//using E_Commerce.Authentication;
//using E_Commerce.Models;
//using E_Commerce.Repositories.Interfaces;
//using Microsoft.EntityFrameworkCore;

//namespace E_Commerce.Repositories
//{
//    public class ReviewRepository : IReviewRepository
//    {
//        private readonly ApplicationDbContext _context;

//        public ReviewRepository(ApplicationDbContext context)
//        {
//            _context = context;
//        }

//        //  Get all reviews 
//        public async Task<IEnumerable<Review>> GetAllReviewsAsync()
//        {
//            return await _context.Reviews
//                .Include(r => r.Product)
//                .Include(r => r.User) 
//                .ToListAsync();
//        }

//        //  Get all reviews for a specific product
//        public async Task<IEnumerable<Review>> GetReviewsByProductAsync(int productId)
//        {
//            return await _context.Reviews
//                .Include(r => r.Product)
//                .Include(r => r.User) 
//                .Where(r => r.ProductId == productId)
//                .ToListAsync();
//        }

//        //  Get single review by Id
//        public async Task<Review?> GetReviewByIdAsync(int reviewId)
//        {
//            return await _context.Reviews
//                .Include(r => r.Product)
//                .Include(r => r.User) 
//                .FirstOrDefaultAsync(r => r.ReviewId == reviewId);
//        }

//        //  Add review
//        public async Task<Review> AddReviewAsync(string userId, Review review)
//        {
//            if (review.Rating < 1 || review.Rating > 5)
//                throw new ArgumentException("Rating must be between 1 and 5");

//            if (string.IsNullOrWhiteSpace(review.Comment))
//                throw new ArgumentException("Comment cannot be empty");

//            review.UserId = userId;
//            review.CreatedAt = DateTime.Now;

//            _context.Reviews.Add(review);
//            await _context.SaveChangesAsync();


//            return await _context.Reviews
//                .Include(r => r.User)
//                .Include(r => r.Product)
//                .FirstOrDefaultAsync(r => r.ReviewId == review.ReviewId);
//        }

//        //  Update review
//        public async Task<bool> UpdateReviewAsync(string userId, int reviewId, string comment, int rating)
//        {
//            var review = await _context.Reviews
//                .FirstOrDefaultAsync(r => r.ReviewId == reviewId && r.UserId == userId);

//            if (review == null) return false;

//            if (rating < 1 || rating > 5)
//                throw new ArgumentException("Rating must be between 1 and 5");

//            if (string.IsNullOrWhiteSpace(comment))
//                throw new ArgumentException("Comment cannot be empty");

//            review.Comment = comment;
//            review.Rating = rating;

//            await _context.SaveChangesAsync();
//            return true;
//        }

//        //  Delete review 
//        public async Task<bool> DeleteReviewAsync(string userId, int reviewId, bool isAdmin)
//        {
//            var review = await _context.Reviews.FirstOrDefaultAsync(r => r.ReviewId == reviewId);

//            if (review == null) return false;

//            if (isAdmin || review.UserId == userId)
//            {
//                _context.Reviews.Remove(review);
//                await _context.SaveChangesAsync();
//                return true;
//            }

//            return false;
//        }
//    }
//}

//using E_Commerce.Authentication;
//using E_Commerce.Models;
//using E_Commerce.Repositories.Interfaces;
//using Microsoft.EntityFrameworkCore;

//namespace E_Commerce.Repositories
//{
//    public class ReviewRepository : IReviewRepository
//    {
//        private readonly ApplicationDbContext _context;

//        public ReviewRepository(ApplicationDbContext context)
//        {
//            _context = context;
//        }

//        public async Task<IEnumerable<Review>> GetAllReviewsAsync()
//        {
//            return await _context.Reviews
//                .Include(r => r.Product)
//                .Include(r => r.User)
//                .ToListAsync();
//        }

//        public async Task<IEnumerable<Review>> GetReviewsByProductAsync(int productId)
//        {
//            return await _context.Reviews
//                .Include(r => r.Product)
//                .Include(r => r.User)
//                .Where(r => r.ProductId == productId)
//                .ToListAsync();
//        }

//        // ✅ New: Get reviews for a seller's products
//        public async Task<IEnumerable<Review>> GetReviewsBySellerAsync(string sellerId)
//        {
//            return await _context.Reviews
//                .Include(r => r.Product)
//                .Include(r => r.User)
//                .Where(r => r.Product.SellerId == sellerId)
//                .ToListAsync();
//        }

//        public async Task<Review?> GetReviewByIdAsync(int reviewId)
//        {
//            return await _context.Reviews
//                .Include(r => r.Product)
//                .Include(r => r.User)
//                .FirstOrDefaultAsync(r => r.ReviewId == reviewId);
//        }

//        public async Task<Review> AddReviewAsync(string userId, Review review)
//        {
//            if (review.Rating < 1 || review.Rating > 5)
//                throw new ArgumentException("Rating must be between 1 and 5");

//            if (string.IsNullOrWhiteSpace(review.Comment))
//                throw new ArgumentException("Comment cannot be empty");

//            review.UserId = userId;
//            review.CreatedAt = DateTime.Now;

//            _context.Reviews.Add(review);
//            await _context.SaveChangesAsync();

//            return await _context.Reviews
//                .Include(r => r.User)
//                .Include(r => r.Product)
//                .FirstOrDefaultAsync(r => r.ReviewId == review.ReviewId);
//        }

//        public async Task<bool> UpdateReviewAsync(string userId, int reviewId, string comment, int rating)
//        {
//            var review = await _context.Reviews
//                .FirstOrDefaultAsync(r => r.ReviewId == reviewId && r.UserId == userId);

//            if (review == null) return false;

//            if (rating < 1 || rating > 5)
//                throw new ArgumentException("Rating must be between 1 and 5");

//            if (string.IsNullOrWhiteSpace(comment))
//                throw new ArgumentException("Comment cannot be empty");

//            review.Comment = comment;
//            review.Rating = rating;

//            await _context.SaveChangesAsync();
//            return true;
//        }

//        public async Task<bool> DeleteReviewAsync(string userId, int reviewId, bool isAdmin)
//        {
//            var review = await _context.Reviews.FirstOrDefaultAsync(r => r.ReviewId == reviewId);

//            if (review == null) return false;

//            if (isAdmin || review.UserId == userId)
//            {
//                _context.Reviews.Remove(review);
//                await _context.SaveChangesAsync();
//                return true;
//            }

//            return false;
//        }
//    }
//}

using E_Commerce.Authentication;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace E_Commerce.Repositories
{
    public class ReviewRepository : IReviewRepository
    {
        private readonly ApplicationDbContext _context;

        public ReviewRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        // Get all reviews 
        public async Task<IEnumerable<Review>> GetAllReviewsAsync()
        {
            return await _context.Reviews
                .Include(r => r.Product)
                .Include(r => r.User)
                .ToListAsync();
        }

        // Get all reviews for a specific product
        public async Task<IEnumerable<Review>> GetReviewsByProductAsync(int productId)
        {
            return await _context.Reviews
                .Include(r => r.Product)
                .Include(r => r.User)
                .Where(r => r.ProductId == productId)
                .ToListAsync();
        }

        // ✅ Get all reviews for seller's products
        public async Task<IEnumerable<Review>> GetReviewsForSellerAsync(string sellerId)
        {
            return await _context.Reviews
                .Include(r => r.Product)
                .Include(r => r.User)
                .Where(r => r.Product.SellerId == sellerId)
                .ToListAsync();
        }

        // Get single review by Id
        public async Task<Review?> GetReviewByIdAsync(int reviewId)
        {
            return await _context.Reviews
                .Include(r => r.Product)
                .Include(r => r.User)
                .FirstOrDefaultAsync(r => r.ReviewId == reviewId);
        }

        // Add review
        public async Task<Review> AddReviewAsync(string userId, Review review)
        {
            if (review.Rating < 1 || review.Rating > 5)
                throw new ArgumentException("Rating must be between 1 and 5");

            if (string.IsNullOrWhiteSpace(review.Comment))
                throw new ArgumentException("Comment cannot be empty");

            review.UserId = userId;
            review.CreatedAt = DateTime.Now;

            _context.Reviews.Add(review);
            await _context.SaveChangesAsync();

            return await _context.Reviews
                .Include(r => r.User)
                .Include(r => r.Product)
                .FirstOrDefaultAsync(r => r.ReviewId == review.ReviewId);
        }

        // Update review
        public async Task<bool> UpdateReviewAsync(string userId, int reviewId, string comment, int rating)
        {
            var review = await _context.Reviews
                .FirstOrDefaultAsync(r => r.ReviewId == reviewId && r.UserId == userId);

            if (review == null) return false;

            if (rating < 1 || rating > 5)
                throw new ArgumentException("Rating must be between 1 and 5");

            if (string.IsNullOrWhiteSpace(comment))
                throw new ArgumentException("Comment cannot be empty");

            review.Comment = comment;
            review.Rating = rating;

            await _context.SaveChangesAsync();
            return true;
        }

        // Delete review 
        public async Task<bool> DeleteReviewAsync(string userId, int reviewId, bool isAdmin)
        {
            var review = await _context.Reviews.FirstOrDefaultAsync(r => r.ReviewId == reviewId);

            if (review == null) return false;

            if (isAdmin || review.UserId == userId)
            {
                _context.Reviews.Remove(review);
                await _context.SaveChangesAsync();
                return true;
            }

            return false;
        }
    }
}

