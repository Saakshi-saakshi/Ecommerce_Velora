using NUnit.Framework;
using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using E_Commerce.Repositories;
using E_Commerce.Models;
using E_Commerce.Authentication;
using System.Collections.Generic;

namespace E_Commerce.Tests.Repositories
{
    [TestFixture]
    public class ReviewRepositoryTests
    {
        private ApplicationDbContext _context;
        private ReviewRepository _reviewRepository;

        [SetUp]
        public void Setup()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(Guid.NewGuid().ToString())
                .ConfigureWarnings(x => x.Ignore(InMemoryEventId.TransactionIgnoredWarning))
                .Options;

            _context = new ApplicationDbContext(options);
            _reviewRepository = new ReviewRepository(_context);

            // Seed user
            var user = new ApplicationUser
            {
                Id = "cust1",
                UserName = "cust@test.com",
                Email = "cust@test.com",
                FullName = "Test Customer"
            };
            _context.Users.Add(user);

            // Seed product
            var product = new Product
            {
                ProductId = 1,
                Name = "Laptop",
                Description = "Test Laptop",
                Price = 1000,
                Stock = 5,
                CategoryId = 1,
                SellerId = "cust1"
            };
            _context.Products.Add(product);

            // Seed existing review
            var review = new Review
            {
                ReviewId = 1,
                Comment = "Good Product",
                Rating = 4,
                ProductId = 1,
                UserId = "cust1"
            };
            _context.Reviews.Add(review);

            _context.SaveChanges();
        }

        [TearDown]
        public void TearDown()
        {
            _context.Dispose();
        }

        [Test]
        public async Task GetAllReviewsAsync_ShouldReturnAllReviews()
        {
            var reviews = await _reviewRepository.GetAllReviewsAsync();

            Assert.AreEqual(1, reviews.Count());
        }

        [Test]
        public async Task GetReviewsByProductAsync_ShouldReturnReviewsForProduct()
        {
            var reviews = await _reviewRepository.GetReviewsByProductAsync(1);

            Assert.AreEqual(1, reviews.Count());
            Assert.AreEqual("Good Product", reviews.First().Comment);
        }

        [Test]
        public async Task GetReviewByIdAsync_ShouldReturnReview()
        {
            var review = await _reviewRepository.GetReviewByIdAsync(1);

            Assert.NotNull(review);
            Assert.AreEqual("Good Product", review!.Comment);
        }

        [Test]
        public async Task AddReviewAsync_ShouldAddReview()
        {
            var review = new Review
            {
                Comment = "Excellent!",
                Rating = 5,
                ProductId = 1
            };

            var result = await _reviewRepository.AddReviewAsync("cust1", review);

            Assert.NotNull(result);
            Assert.AreEqual("Excellent!", result.Comment);
            Assert.AreEqual(2, _context.Reviews.Count());
        }

        [Test]
        public void AddReviewAsync_ShouldThrow_WhenInvalidRating()
        {
            var review = new Review
            {
                Comment = "Bad rating",
                Rating = 6,
                ProductId = 1
            };

            var ex = Assert.ThrowsAsync<ArgumentException>(async () =>
                await _reviewRepository.AddReviewAsync("cust1", review)
            );

            Assert.That(ex!.Message, Is.EqualTo("Rating must be between 1 and 5"));
        }

        [Test]
        public void AddReviewAsync_ShouldThrow_WhenCommentEmpty()
        {
            var review = new Review
            {
                Comment = "",
                Rating = 3,
                ProductId = 1
            };

            var ex = Assert.ThrowsAsync<ArgumentException>(async () =>
                await _reviewRepository.AddReviewAsync("cust1", review)
            );

            Assert.That(ex!.Message, Is.EqualTo("Comment cannot be empty"));
        }

        [Test]
        public async Task UpdateReviewAsync_ShouldUpdateReview()
        {
            var result = await _reviewRepository.UpdateReviewAsync("cust1", 1, "Updated Comment", 5);

            Assert.True(result);
            var review = await _reviewRepository.GetReviewByIdAsync(1);
            Assert.AreEqual("Updated Comment", review!.Comment);
            Assert.AreEqual(5, review.Rating);
        }

        [Test]
        public void UpdateReviewAsync_ShouldThrow_WhenInvalidRating()
        {
            Assert.ThrowsAsync<ArgumentException>(async () =>
                await _reviewRepository.UpdateReviewAsync("cust1", 1, "Test", 0)
            );
        }

        [Test]
        public void UpdateReviewAsync_ShouldThrow_WhenCommentEmpty()
        {
            Assert.ThrowsAsync<ArgumentException>(async () =>
                await _reviewRepository.UpdateReviewAsync("cust1", 1, "", 3)
            );
        }

        [Test]
        public async Task UpdateReviewAsync_ShouldReturnFalse_WhenReviewNotFound()
        {
            var result = await _reviewRepository.UpdateReviewAsync("cust1", 99, "Comment", 3);

            Assert.False(result);
        }

        [Test]
        public async Task DeleteReviewAsync_ShouldDelete_WhenByUser()
        {
            var result = await _reviewRepository.DeleteReviewAsync("cust1", 1, false);

            Assert.True(result);
            Assert.AreEqual(0, _context.Reviews.Count());
        }

        [Test]
        public async Task DeleteReviewAsync_ShouldDelete_WhenByAdmin()
        {
            var result = await _reviewRepository.DeleteReviewAsync("admin", 1, true);

            Assert.True(result);
            Assert.AreEqual(0, _context.Reviews.Count());
        }

        [Test]
        public async Task DeleteReviewAsync_ShouldReturnFalse_WhenUnauthorizedUser()
        {
            var result = await _reviewRepository.DeleteReviewAsync("otherUser", 1, false);

            Assert.False(result);
            Assert.AreEqual(1, _context.Reviews.Count());
        }

        [Test]
        public async Task DeleteReviewAsync_ShouldReturnFalse_WhenReviewNotFound()
        {
            var result = await _reviewRepository.DeleteReviewAsync("cust1", 99, true);

            Assert.False(result);
        }
    }
}
