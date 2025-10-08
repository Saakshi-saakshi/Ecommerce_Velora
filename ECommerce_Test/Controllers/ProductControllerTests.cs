using E_Commerce.Controllers;
using E_Commerce.DTOs;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using Moq;
using NUnit.Framework;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace E_Commerce.Tests.Controllers
{
    [TestFixture]
    public class ProductControllerTests
    {
        private Mock<IProductRepository> _mockRepo;
        private Mock<ILogger<ProductController>> _mockLogger;
        private ProductController _controller;

        [SetUp]
        public void Setup()
        {
            _mockRepo = new Mock<IProductRepository>();
            _mockLogger = new Mock<ILogger<ProductController>>();

            _controller = new ProductController(_mockRepo.Object, _mockLogger.Object);

            var user = new ClaimsPrincipal(new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.NameIdentifier, "seller123"),
                new Claim(ClaimTypes.Role, "Seller")
            }, "mock"));

            _controller.ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext { User = user }
            };

            _controller.ControllerContext.HttpContext.Request.Scheme = "http";
            _controller.ControllerContext.HttpContext.Request.Host = new HostString("localhost");
        }

        // ============= GET PRODUCTS (Customer) =============
        [Test]
        public async Task GetProducts_ShouldReturnMappedProductList()
        {
            // Arrange
            var products = new List<Product>
            {
                new Product
                {
                    ProductId = 1, Name = "Phone", Description = "Smartphone", Price = 999,
                    Stock = 10, CategoryId = 2, Category = new Category { Name = "Electronics" },
                    Seller = new Authentication.ApplicationUser { SellerName = "ABC Store" },
                    Reviews = new List<Review> { new Review { Rating = 4 }, new Review { Rating = 5 } }
                }
            };
            _mockRepo.Setup(r => r.GetAllForCustomerAsync()).ReturnsAsync(products);

            // Act
            var result = await _controller.GetProducts();

            // Assert
            var ok = result.Result as OkObjectResult;
            Assert.IsNotNull(ok);
            var list = ok.Value as List<ProductReadDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("Phone", list[0].Name);
            Assert.AreEqual(4.5, list[0].AverageRating);
        }

        // ============= GET BY CATEGORY NAME =============
        [Test]
        public async Task GetByCategoryName_ShouldReturnProducts_WhenFound()
        {
            // Arrange
            var products = new List<Product>
            {
                new Product { ProductId = 1, Name = "Shoes", Category = new Category { Name = "Fashion" } }
            };
            _mockRepo.Setup(r => r.GetByCategoryNameAsync("Fashion")).ReturnsAsync(products);

            // Act
            var result = await _controller.GetByCategoryName("Fashion");

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<ProductReadDto>;
            Assert.AreEqual("Shoes", list.First().Name);
        }

        // ============= GET BY ID =============
        [Test]
        public async Task GetProduct_ShouldReturnNotFound_WhenProductInactive()
        {
            // Arrange
            var product = new Product { ProductId = 1, IsActive = false };
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(product);

            // Act
            var result = await _controller.GetProduct(1);

            // Assert
            Assert.IsInstanceOf<NotFoundObjectResult>(result.Result);
        }

        [Test]
        public async Task GetProduct_ShouldReturnOk_WhenProductFound()
        {
            // Arrange
            var product = new Product
            {
                ProductId = 1,
                IsActive = true,
                Name = "Laptop",
                Price = 2000,
                Category = new Category { Name = "Electronics" },
                Seller = new Authentication.ApplicationUser { SellerName = "Tech Store" }
            };

            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(product);

            // Act
            var result = await _controller.GetProduct(1);

            // Assert
            var ok = result.Result as OkObjectResult;
            Assert.IsNotNull(ok);
            var dto = ok.Value as ProductReadDto;
            Assert.AreEqual("Laptop", dto.Name);
        }

        // ============= GET SELLER PRODUCTS =============
        [Test]
        public async Task GetSellerProducts_ShouldReturnOk_WhenSellerAuthenticated()
        {
            // Arrange
            var products = new List<Product>
            {
                new Product { ProductId = 1, Name = "Book", SellerId = "seller123" }
            };
            _mockRepo.Setup(r => r.GetAllForSellerAsync("seller123", true)).ReturnsAsync(products);

            // Act
            var result = await _controller.GetSellerProducts();

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<ProductReadDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("Book", list[0].Name);
        }

        // ============= PUT PRODUCT =============
        [Test]
        public async Task PutProduct_ShouldReturnNotFound_WhenProductDoesNotExist()
        {
            // Arrange
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync((Product)null);

            // Act
            var result = await _controller.PutProduct(1, new ProductUpdateDto(), null);

            // Assert
            Assert.IsInstanceOf<NotFoundObjectResult>(result);
        }

        [Test]
        public async Task PutProduct_ShouldReturnForbid_WhenNotSellerOfProduct()
        {
            // Arrange
            var product = new Product { ProductId = 1, IsActive = true, SellerId = "otherSeller" };
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(product);

            // Act
            var result = await _controller.PutProduct(1, new ProductUpdateDto(), null);

            // Assert
            Assert.IsInstanceOf<ForbidResult>(result);
        }

        [Test]
        public async Task PutProduct_ShouldReturnOk_WhenUpdatedSuccessfully()
        {
            // Arrange
            var product = new Product
            {
                ProductId = 1,
                IsActive = true,
                SellerId = "seller123",
                Description = "Old"
            };

            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(product);
            _mockRepo.Setup(r => r.UpdateAsync(product)).Returns(Task.CompletedTask);

            var dto = new ProductUpdateDto { Description = "New", Price = 999, Stock = 20 };

            // Act
            var result = await _controller.PutProduct(1, dto, null);

            // Assert
            Assert.IsInstanceOf<OkObjectResult>(result);
            Assert.AreEqual("New", product.Description);
        }

        // ============= DELETE PRODUCT =============
        [Test]
        public async Task DeleteProduct_ShouldReturnNotFound_WhenProductMissing()
        {
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync((Product)null);

            var result = await _controller.DeleteProduct(1);

            Assert.IsInstanceOf<NotFoundResult>(result);
        }

        [Test]
        public async Task DeleteProduct_ShouldReturnForbid_WhenSellerDoesNotOwnProduct()
        {
            var product = new Product { ProductId = 1, SellerId = "otherSeller" };
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(product);

            var result = await _controller.DeleteProduct(1);

            Assert.IsInstanceOf<ForbidResult>(result);
        }

        [Test]
        public async Task DeleteProduct_ShouldReturnOk_WhenDeletedByOwner()
        {
            var product = new Product { ProductId = 1, SellerId = "seller123" };
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(product);

            var result = await _controller.DeleteProduct(1);

            Assert.IsInstanceOf<OkObjectResult>(result);
            _mockRepo.Verify(r => r.SoftDeleteAsync(1), Times.Once);
        }

        // ============= RESTORE PRODUCT =============
        [Test]
        public async Task RestoreProduct_ShouldReturnNotFound_WhenMissing()
        {
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync((Product)null);

            var result = await _controller.RestoreProduct(1);

            Assert.IsInstanceOf<NotFoundObjectResult>(result);
        }

        [Test]
        public async Task RestoreProduct_ShouldReturnForbid_WhenNotOwner()
        {
            var product = new Product { ProductId = 1, SellerId = "otherSeller", IsActive = false };
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(product);

            var result = await _controller.RestoreProduct(1);

            Assert.IsInstanceOf<ForbidResult>(result);
        }

        [Test]
        public async Task RestoreProduct_ShouldReturnBadRequest_WhenAlreadyActive()
        {
            var product = new Product { ProductId = 1, SellerId = "seller123", IsActive = true };
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(product);

            var result = await _controller.RestoreProduct(1);

            Assert.IsInstanceOf<BadRequestObjectResult>(result);
        }

        [Test]
        public async Task RestoreProduct_ShouldReturnOk_WhenRestored()
        {
            var product = new Product { ProductId = 1, SellerId = "seller123", IsActive = false };
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(product);
            _mockRepo.Setup(r => r.UpdateAsync(product)).Returns(Task.CompletedTask);

            var result = await _controller.RestoreProduct(1);

            Assert.IsInstanceOf<OkObjectResult>(result);
            Assert.IsTrue(product.IsActive);
        }
    }
}
