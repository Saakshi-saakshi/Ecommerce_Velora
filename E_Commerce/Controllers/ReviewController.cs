//using E_Commerce.DTOs;
//using E_Commerce.Models;
//using E_Commerce.Repositories.Interfaces;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;
//using System.Security.Claims;

//namespace E_Commerce.Controllers
//{
//    [Route("api/[controller]")]
//    [ApiController]
//    public class ReviewController : ControllerBase
//    {
//        private readonly IReviewRepository _reviewRepository;
//        private readonly ILogger<ReviewController> _logger;

//        public ReviewController(IReviewRepository reviewRepository, ILogger<ReviewController> logger)
//        {
//            _reviewRepository = reviewRepository;
//            _logger = logger;
//        }

//        // GET: api/review (All reviews - open to everyone)
//        [AllowAnonymous]
//        [HttpGet]
//        public async Task<IActionResult> GetAllReviews()
//        {
//            try
//            {
//                var reviews = await _reviewRepository.GetAllReviewsAsync();
//                _logger.LogInformation("Fetched {Count} reviews", reviews.Count());

//                var dtos = reviews.Select(r => new ReviewDto
//                {
//                    ReviewId = r.ReviewId,
//                    ProductId = r.ProductId,
//                    Rating = r.Rating,
//                    Comment = r.Comment,
//                    CustomerName = r.User?.FullName ?? "Unknown", 
//                    CreatedAt = r.CreatedAt
//                }).ToList();

//                return Ok(dtos);
//            }
//            catch (Exception ex)
//            {
//                _logger.LogError(ex, "Error fetching all reviews");
//                return StatusCode(500, new { message = "Error fetching reviews", detail = ex.Message });
//            }
//        }

//        // GET: api/review/product/{productId}
//        [AllowAnonymous]
//        [HttpGet("product/{productId}")]
//        public async Task<IActionResult> GetReviewsByProduct(int productId)
//        {
//            try
//            {
//                var reviews = await _reviewRepository.GetReviewsByProductAsync(productId);
//                _logger.LogInformation("Fetched {Count} reviews for Product {ProductId}", reviews.Count(), productId);

//                var dtos = reviews.Select(r => new ReviewDto
//                {
//                    ReviewId = r.ReviewId,
//                    ProductId = r.ProductId,
//                    Rating = r.Rating,
//                    Comment = r.Comment,
//                    CustomerName = r.User?.FullName ?? "Unknown", // fallback
//                    CreatedAt = r.CreatedAt
//                });

//                return Ok(dtos);
//            }
//            catch (Exception ex)
//            {
//                _logger.LogError(ex, "Error fetching reviews for Product {ProductId}", productId);
//                return StatusCode(500, new { message = "Error fetching reviews", detail = ex.Message });
//            }
//        }

//        // POST: api/review/add
//        [Authorize(Roles = "Customer")]
//        [HttpPost("add")]
//        public async Task<IActionResult> AddReview([FromBody] ReviewDto dto)
//        {
//            try
//            {
//                if (!ModelState.IsValid) return BadRequest(ModelState);
//                if (dto.Rating < 1 || dto.Rating > 5)
//                    return BadRequest(new { message = "Rating must be between 1 and 5" });

//                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//                var fullName = User.Claims.FirstOrDefault(c => c.Type == "FullName")?.Value ?? User.Identity?.Name;

//                var review = new Review
//                {
//                    ProductId = dto.ProductId,
//                    Rating = dto.Rating,
//                    Comment = dto.Comment
//                };

//                var created = await _reviewRepository.AddReviewAsync(userId, review);

//                var result = new ReviewDto
//                {
//                    ReviewId = created.ReviewId,
//                    ProductId = created.ProductId,
//                    Rating = created.Rating,
//                    Comment = created.Comment,
//                    CustomerName = fullName, 
//                    CreatedAt = created.CreatedAt
//                };

//                _logger.LogInformation("Customer {UserId} added Review {ReviewId} for Product {ProductId} with Rating {Rating}",
//                    userId, created.ReviewId, created.ProductId, created.Rating);

//                return Ok(new { message = "Review added successfully", review = result });
//            }
//            catch (Exception ex)
//            {
//                _logger.LogError(ex, "Error adding review for Product {ProductId} by User {UserId}", dto.ProductId, User.FindFirstValue(ClaimTypes.NameIdentifier));
//                return StatusCode(500, new { message = "Error adding review", detail = ex.Message });
//            }
//        }

//        //  PUT: api/review/update/{id}
//        [Authorize(Roles = "Customer")]
//        [HttpPut("update/{id}")]
//        public async Task<IActionResult> UpdateReview(int id, [FromBody] ReviewDto dto)
//        {
//            try
//            {
//                if (dto.Rating < 1 || dto.Rating > 5)
//                    return BadRequest(new { message = "Rating must be between 1 and 5" });

//                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

//                var updated = await _reviewRepository.UpdateReviewAsync(userId, id, dto.Comment, dto.Rating);

//                if (!updated) return NotFound(new { message = "Review not found or not yours" });

//                _logger.LogInformation("Customer {UserId} updated Review {ReviewId}", userId, id);

//                return Ok(new { message = "Review updated successfully" });
//            }
//            catch (Exception ex)
//            {
//                _logger.LogError(ex, "Error updating Review {ReviewId} by User {UserId}", id, User.FindFirstValue(ClaimTypes.NameIdentifier));
//                return StatusCode(500, new { message = "Error updating review", detail = ex.Message });
//            }
//        }

//        // DELETE: api/review/delete/{id}
//        [Authorize(Roles = "Admin,Customer")]
//        [HttpDelete("delete/{id}")]
//        public async Task<IActionResult> DeleteReview(int id)
//        {
//            try
//            {
//                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//                var isAdmin = User.IsInRole("Admin");

//                var deleted = await _reviewRepository.DeleteReviewAsync(userId, id, isAdmin);

//                if (!deleted) return NotFound(new { message = "Review not found or not allowed" });

//                _logger.LogInformation("Review {ReviewId} deleted by {Role} ({UserId})",
//                    id, isAdmin ? "Admin" : "Customer", userId);

//                return Ok(new { message = "Review deleted successfully" });
//            }
//            catch (Exception ex)
//            {
//                _logger.LogError(ex, "Error deleting Review {ReviewId} by User {UserId}", id, User.FindFirstValue(ClaimTypes.NameIdentifier));
//                return StatusCode(500, new { message = "Error deleting review", detail = ex.Message });
//            }
//        }
//    }
//}

using E_Commerce.DTOs;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace E_Commerce.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReviewController : ControllerBase
    {
        private readonly IReviewRepository _reviewRepository;
        private readonly IOrderRepository _orderRepository;
        private readonly ILogger<ReviewController> _logger;

        public ReviewController(
            IReviewRepository reviewRepository,
            IOrderRepository orderRepository,
            ILogger<ReviewController> logger)
        {
            _reviewRepository = reviewRepository;
            _orderRepository = orderRepository;
            _logger = logger;
        }

        // GET: api/review (All reviews - open to everyone)
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAllReviews()
        {
            try
            {
                var reviews = await _reviewRepository.GetAllReviewsAsync();
                _logger.LogInformation("Fetched {Count} reviews", reviews.Count());

                var dtos = reviews.Select(r => new ReviewDto
                {
                    ReviewId = r.ReviewId,
                    ProductId = r.ProductId,
                    ProductName = r.Product?.Name,
                    Rating = r.Rating,
                    Comment = r.Comment,
                    CustomerName = r.User?.FullName ?? "Unknown",
                    UserId = r.UserId, // ✅ added
                    CreatedAt = r.CreatedAt
                }).ToList();


                return Ok(dtos);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching all reviews");
                return StatusCode(500, new { message = "Error fetching reviews", detail = ex.Message });
            }
        }

        // GET: api/review/product/{productId}
        [AllowAnonymous]
        [HttpGet("product/{productId}")]
        public async Task<IActionResult> GetReviewsByProduct(int productId)
        {
            try
            {
                var reviews = await _reviewRepository.GetReviewsByProductAsync(productId);
                _logger.LogInformation("Fetched {Count} reviews for Product {ProductId}", reviews.Count(), productId);

                var dtos = reviews.Select(r => new ReviewDto
                {
                    ReviewId = r.ReviewId,
                    ProductId = r.ProductId,
                    Rating = r.Rating,
                    Comment = r.Comment,
                    CustomerName = r.User?.FullName ?? "Unknown",
                    UserId = r.UserId, // ✅ added
                    CreatedAt = r.CreatedAt
                });


                return Ok(dtos);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching reviews for Product {ProductId}", productId);
                return StatusCode(500, new { message = "Error fetching reviews", detail = ex.Message });
            }
        }

        // ✅ GET: api/review/seller (Seller can view reviews for their products)
        [Authorize(Roles = "Seller")]
        [HttpGet("seller")]
        public async Task<IActionResult> GetReviewsForSeller()
        {
            try
            {
                var sellerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                if (string.IsNullOrEmpty(sellerId))
                    return Unauthorized(new { message = "Invalid seller credentials" });

                var reviews = await _reviewRepository.GetReviewsForSellerAsync(sellerId);

                var dtos = reviews.Select(r => new ReviewDto
                {
                    ReviewId = r.ReviewId,
                    ProductId = r.ProductId,
                    ProductName = r.Product?.Name, // ✅ new field
                    Rating = r.Rating,
                    Comment = r.Comment,
                    CustomerName = r.User?.FullName ?? "Unknown",
                    UserId = r.UserId,
                    CreatedAt = r.CreatedAt
                }).ToList();

                _logger.LogInformation("Seller {SellerId} fetched {Count} reviews", sellerId, dtos.Count);

                return Ok(dtos);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching reviews for seller");
                return StatusCode(500, new { message = "Error fetching seller reviews", detail = ex.Message });
            }
        }

        // POST: api/review/add
        [Authorize(Roles = "Customer")]
        [HttpPost("add")]
        public async Task<IActionResult> AddReview([FromBody] ReviewDto dto)
        {
            try
            {
                if (!ModelState.IsValid) return BadRequest(ModelState);
                if (dto.Rating < 1 || dto.Rating > 5)
                    return BadRequest(new { message = "Rating must be between 1 and 5" });

                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                var fullName = User.Claims.FirstOrDefault(c => c.Type == "FullName")?.Value ?? User.Identity?.Name;

                // ✅ Eligibility Check: ensure the user purchased this product
                var hasPurchased = await _orderRepository.HasUserPurchasedProductAsync(userId, dto.ProductId);
                if (!hasPurchased)
                {
                    _logger.LogWarning("User {UserId} attempted to review Product {ProductId} without purchase", userId, dto.ProductId);
                    return Forbid("You can only review products you have purchased and paid for.");
                }

                var review = new Review
                {
                    ProductId = dto.ProductId,
                    Rating = dto.Rating,
                    Comment = dto.Comment
                };

                var created = await _reviewRepository.AddReviewAsync(userId, review);

                var result = new ReviewDto
                {
                    ReviewId = created.ReviewId,
                    ProductId = created.ProductId,
                    Rating = created.Rating,
                    Comment = created.Comment,
                    CustomerName = fullName,
                    UserId = created.UserId, // ✅ added
                    CreatedAt = created.CreatedAt
                };


                _logger.LogInformation("Customer {UserId} added Review {ReviewId} for Product {ProductId} with Rating {Rating}",
                    userId, created.ReviewId, created.ProductId, created.Rating);

                return Ok(new { message = "Review added successfully", review = result });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error adding review for Product {ProductId} by User {UserId}", dto.ProductId, User.FindFirstValue(ClaimTypes.NameIdentifier));
                return StatusCode(500, new { message = "Error adding review", detail = ex.Message });
            }
        }

        // PUT: api/review/update/{id}
        [Authorize(Roles = "Customer")]
        [HttpPut("update/{id}")]
        public async Task<IActionResult> UpdateReview(int id, [FromBody] ReviewDto dto)
        {
            try
            {
                if (dto.Rating < 1 || dto.Rating > 5)
                    return BadRequest(new { message = "Rating must be between 1 and 5" });

                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

                var updated = await _reviewRepository.UpdateReviewAsync(userId, id, dto.Comment, dto.Rating);

                if (!updated) return NotFound(new { message = "Review not found or not yours" });

                _logger.LogInformation("Customer {UserId} updated Review {ReviewId}", userId, id);

                return Ok(new { message = "Review updated successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating Review {ReviewId} by User {UserId}", id, User.FindFirstValue(ClaimTypes.NameIdentifier));
                return StatusCode(500, new { message = "Error updating review", detail = ex.Message });
            }
        }

        // DELETE: api/review/delete/{id}
        [Authorize(Roles = "Admin,Customer")]
        [HttpDelete("delete/{id}")]
        public async Task<IActionResult> DeleteReview(int id)
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                var isAdmin = User.IsInRole("Admin");

                var deleted = await _reviewRepository.DeleteReviewAsync(userId, id, isAdmin);

                if (!deleted) return NotFound(new { message = "Review not found or not allowed" });

                _logger.LogInformation("Review {ReviewId} deleted by {Role} ({UserId})",
                    id, isAdmin ? "Admin" : "Customer", userId);

                return Ok(new { message = "Review deleted successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting Review {ReviewId} by User {UserId}", id, User.FindFirstValue(ClaimTypes.NameIdentifier));
                return StatusCode(500, new { message = "Error deleting review", detail = ex.Message });
            }
        }
    }
}
