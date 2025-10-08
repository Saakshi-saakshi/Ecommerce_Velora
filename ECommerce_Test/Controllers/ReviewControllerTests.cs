using E_Commerce.Controllers;
using E_Commerce.DTOs;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using Moq;
using NUnit.Framework;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace E_Commerce.Tests.Controllers
{
    [TestFixture]
    public class ReviewControllerTests
    {
        private Mock<IReviewRepository> _mockReviewRepo;
        private Mock<IOrderRepository> _mockOrderRepo;
        private Mock<ILogger<ReviewController>> _mockLogger;
        private ReviewController _controller;

        [SetUp]
        public void Setup()
        {
            _mockReviewRepo = new Mock<IReviewRepository>();
            _mockOrderRepo = new Mock<IOrderRepository>();
            _mockLogger = new Mock<ILogger<ReviewController>>();
            _controller = new ReviewController(_mockReviewRepo.Object, _mockOrderRepo.Object, _mockLogger.Object);

            var user = new ClaimsPrincipal(new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.NameIdentifier, "customer123"),
                new Claim("FullName", "John Doe"),
                new Claim(ClaimTypes.Role, "Customer")
            }, "mock"));

            _controller.ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext { User = user }
            };
        }

        // ================== GET ALL REVIEWS ==================
        [Test]
        public async Task GetAllReviews_ShouldReturnListOfReviews()
        {
            // Arrange
            var reviews = new List<Review>
            {
                new Review
                {
                    ReviewId = 1,
                    ProductId = 10,
                    Comment = "Great product",
                    Rating = 5,
                    User = new Authentication.ApplicationUser { FullName = "John Doe" },
                    CreatedAt = DateTime.UtcNow
                }
            };

            _mockReviewRepo.Setup(r => r.GetAllReviewsAsync()).ReturnsAsync(reviews);

            // Act
            var result = await _controller.GetAllReviews();

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<ReviewDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("Great product", list[0].Comment);
        }

        [Test]
        public async Task GetAllReviews_ShouldReturn500_WhenExceptionThrown()
        {
            _mockReviewRepo.Setup(r => r.GetAllReviewsAsync()).ThrowsAsync(new Exception("DB failed"));

            var result = await _controller.GetAllReviews();

            var obj = result as ObjectResult;
            Assert.AreEqual(500, obj?.StatusCode);
        }

        // ================== GET BY PRODUCT ==================
        [Test]
        public async Task GetReviewsByProduct_ShouldReturnProductReviews()
        {
            var reviews = new List<Review>
            {
                new Review { ReviewId = 2, ProductId = 10, Comment = "Good", Rating = 4 }
            };

            _mockReviewRepo.Setup(r => r.GetReviewsByProductAsync(10)).ReturnsAsync(reviews);

            var result = await _controller.GetReviewsByProduct(10);

            var ok = result as OkObjectResult;
            var list = ok.Value as IEnumerable<ReviewDto>;
            Assert.AreEqual(1, list.Count());
            Assert.AreEqual(4, list.First().Rating);
        }

        [Test]
        public async Task GetReviewsByProduct_ShouldReturn500_WhenError()
        {
            _mockReviewRepo.Setup(r => r.GetReviewsByProductAsync(10)).ThrowsAsync(new Exception("DB failed"));

            var result = await _controller.GetReviewsByProduct(10);

            var obj = result as ObjectResult;
            Assert.AreEqual(500, obj?.StatusCode);
        }

        // ================== GET SELLER REVIEWS ==================
        [Test]
        public async Task GetReviewsForSeller_ShouldReturnSellerReviews()
        {
            var sellerUser = new ClaimsPrincipal(new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.NameIdentifier, "seller123"),
                new Claim(ClaimTypes.Role, "Seller")
            }, "mock"));

            _controller.ControllerContext.HttpContext.User = sellerUser;

            var reviews = new List<Review>
            {
                new Review
                {
                    ReviewId = 3,
                    ProductId = 20,
                    Comment = "Nice phone",
                    Rating = 5,
                    Product = new Product { Name = "iPhone" },
                    User = new Authentication.ApplicationUser { FullName = "Alice" }
                }
            };

            _mockReviewRepo.Setup(r => r.GetReviewsForSellerAsync("seller123"))
                .ReturnsAsync(reviews);

            var result = await _controller.GetReviewsForSeller();

            var ok = result as OkObjectResult;
            var list = ok.Value as List<ReviewDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("iPhone", list[0].ProductName);
        }

        [Test]
        public async Task GetReviewsForSeller_ShouldReturnUnauthorized_WhenSellerIdMissing()
        {
            var invalidUser = new ClaimsPrincipal(new ClaimsIdentity()); // No claims
            _controller.ControllerContext.HttpContext.User = invalidUser;

            var result = await _controller.GetReviewsForSeller();

            var obj = result as ObjectResult;
            Assert.AreEqual(401, obj?.StatusCode);
        }

        // ================== ADD REVIEW ==================
        [Test]
        public async Task AddReview_ShouldReturnOk_WhenAddedSuccessfully()
        {
            // Arrange
            var dto = new ReviewDto { ProductId = 10, Rating = 5, Comment = "Excellent" };
            _mockOrderRepo.Setup(r => r.HasUserPurchasedProductAsync("customer123", 10)).ReturnsAsync(true);

            var review = new Review
            {
                ReviewId = 100,
                ProductId = 10,
                Rating = 5,
                Comment = "Excellent",
                UserId = "customer123",
                CreatedAt = DateTime.UtcNow
            };

            _mockReviewRepo.Setup(r => r.AddReviewAsync("customer123", It.IsAny<Review>())).ReturnsAsync(review);

            // Act
            var result = await _controller.AddReview(dto);

            // Assert
            var ok = result as OkObjectResult;
            Assert.IsNotNull(ok);

            var value = ok.Value;
            var msgProp = value.GetType().GetProperty("message");
            Assert.AreEqual("Review added successfully", msgProp.GetValue(value));
        }

        [Test]
        public async Task AddReview_ShouldReturnForbid_WhenNotPurchased()
        {
            var dto = new ReviewDto { ProductId = 10, Rating = 5, Comment = "Good" };
            _mockOrderRepo.Setup(r => r.HasUserPurchasedProductAsync("customer123", 10)).ReturnsAsync(false);

            var result = await _controller.AddReview(dto);

            Assert.IsInstanceOf<ForbidResult>(result);
        }

        [Test]
        public async Task AddReview_ShouldReturn400_WhenInvalidRating()
        {
            var dto = new ReviewDto { ProductId = 10, Rating = 6, Comment = "Bad rating" };

            var result = await _controller.AddReview(dto);

            var bad = result as BadRequestObjectResult;
            Assert.AreEqual(400, bad?.StatusCode);
        }

        [Test]
        public async Task AddReview_ShouldReturn500_WhenExceptionThrown()
        {
            var dto = new ReviewDto { ProductId = 10, Rating = 5, Comment = "Good" };
            _mockOrderRepo.Setup(r => r.HasUserPurchasedProductAsync("customer123", 10))
                          .ThrowsAsync(new Exception("DB failed"));

            var result = await _controller.AddReview(dto);

            var obj = result as ObjectResult;
            Assert.AreEqual(500, obj?.StatusCode);
        }

        // ================== UPDATE REVIEW ==================
        [Test]
        public async Task UpdateReview_ShouldReturnOk_WhenUpdated()
        {
            _mockReviewRepo.Setup(r => r.UpdateReviewAsync("customer123", 1, "Updated", 4))
                           .ReturnsAsync(true);

            var dto = new ReviewDto { Comment = "Updated", Rating = 4 };

            var result = await _controller.UpdateReview(1, dto);

            var ok = result as OkObjectResult;
            var val = ok.Value;
            var msg = val.GetType().GetProperty("message").GetValue(val);
            Assert.AreEqual("Review updated successfully", msg);
        }

        [Test]
        public async Task UpdateReview_ShouldReturnNotFound_WhenNotUpdated()
        {
            _mockReviewRepo.Setup(r => r.UpdateReviewAsync("customer123", 1, "x", 3))
                           .ReturnsAsync(false);

            var dto = new ReviewDto { Comment = "x", Rating = 3 };

            var result = await _controller.UpdateReview(1, dto);

            var notFound = result as NotFoundObjectResult;
            Assert.AreEqual(404, notFound?.StatusCode);
        }

        [Test]
        public async Task UpdateReview_ShouldReturn400_WhenInvalidRating()
        {
            var dto = new ReviewDto { Rating = 10, Comment = "Bad" };

            var result = await _controller.UpdateReview(1, dto);

            var bad = result as BadRequestObjectResult;
            Assert.AreEqual(400, bad?.StatusCode);
        }

        [Test]
        public async Task UpdateReview_ShouldReturn500_WhenExceptionThrown()
        {
            _mockReviewRepo.Setup(r => r.UpdateReviewAsync("customer123", 1, "ok", 5))
                           .ThrowsAsync(new Exception("DB error"));

            var dto = new ReviewDto { Comment = "ok", Rating = 5 };
            var result = await _controller.UpdateReview(1, dto);

            var obj = result as ObjectResult;
            Assert.AreEqual(500, obj?.StatusCode);
        }

        // ================== DELETE REVIEW ==================
        [Test]
        public async Task DeleteReview_ShouldReturnOk_WhenDeleted()
        {
            _mockReviewRepo.Setup(r => r.DeleteReviewAsync("customer123", 1, false))
                           .ReturnsAsync(true);

            var result = await _controller.DeleteReview(1);

            var ok = result as OkObjectResult;
            var val = ok.Value;
            var msg = val.GetType().GetProperty("message").GetValue(val);
            Assert.AreEqual("Review deleted successfully", msg);
        }

        [Test]
        public async Task DeleteReview_ShouldReturnNotFound_WhenNotDeleted()
        {
            _mockReviewRepo.Setup(r => r.DeleteReviewAsync("customer123", 1, false))
                           .ReturnsAsync(false);

            var result = await _controller.DeleteReview(1);

            var notFound = result as NotFoundObjectResult;
            Assert.AreEqual(404, notFound?.StatusCode);
        }

        [Test]
        public async Task DeleteReview_ShouldReturn500_WhenExceptionThrown()
        {
            _mockReviewRepo.Setup(r => r.DeleteReviewAsync("customer123", 1, false))
                           .ThrowsAsync(new Exception("DB error"));

            var result = await _controller.DeleteReview(1);

            var obj = result as ObjectResult;
            Assert.AreEqual(500, obj?.StatusCode);
        }
    }
}
