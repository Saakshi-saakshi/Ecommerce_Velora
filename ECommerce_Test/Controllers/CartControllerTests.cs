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
    public class CartControllerTests
    {
        private Mock<ICartRepository> _mockCartRepo;
        private Mock<IProductRepository> _mockProductRepo;
        private Mock<ILogger<CartController>> _mockLogger;
        private CartController _controller;

        [SetUp]
        public void Setup()
        {
            _mockCartRepo = new Mock<ICartRepository>();
            _mockProductRepo = new Mock<IProductRepository>();
            _mockLogger = new Mock<ILogger<CartController>>();

            _controller = new CartController(
                _mockCartRepo.Object,
                _mockProductRepo.Object,
                _mockLogger.Object
            );

            // Fake authenticated user (ClaimTypes.NameIdentifier)
            var user = new ClaimsPrincipal(new ClaimsIdentity(new Claim[]
            {
                new Claim(ClaimTypes.NameIdentifier, "user123")
            }, "mock"));

            _controller.ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext { User = user }
            };
        }

        // ==================== GET CART ====================
        [Test]
        public async Task GetCart_ShouldReturnEmptyList_WhenCartIsEmpty()
        {
            // Arrange
            _mockCartRepo
                .Setup(r => r.GetCartByUserIdAsync("user123"))
                .ReturnsAsync((ShoppingCart)null);

            // Act
            var result = await _controller.GetCart();

            // Assert
            var okResult = result as OkObjectResult;
            Assert.IsNotNull(okResult);
            Assert.IsInstanceOf<List<CartDto>>(okResult.Value);
            Assert.AreEqual(200, okResult.StatusCode);
        }

        [Test]
        public async Task GetCart_ShouldReturnCartItems_WhenCartHasItems()
        {
            // Arrange
            var cart = new ShoppingCart
            {
                CartItems = new List<CartItem>
                {
                    new CartItem
                    {
                        CartItemId = 1,
                        ProductId = 10,
                        Quantity = 2,
                        Product = new Product
                        {
                            ProductId = 10,
                            Name = "Test Product",
                            Price = 99.99m,
                            ImageUrl = "/images/test.jpg"
                        }
                    }
                }
            };

            _mockCartRepo
                .Setup(r => r.GetCartByUserIdAsync("user123"))
                .ReturnsAsync(cart);

            _controller.ControllerContext.HttpContext.Request.Scheme = "http";
            _controller.ControllerContext.HttpContext.Request.Host = new HostString("localhost");

            // Act
            var result = await _controller.GetCart();

            // Assert
            var okResult = result as OkObjectResult;
            Assert.IsNotNull(okResult);
            var list = okResult.Value as List<CartDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("Test Product", list[0].ProductName);
        }

        // ==================== ADD TO CART ====================
        [Test]
        public async Task AddToCart_ShouldReturnNotFound_WhenProductDoesNotExist()
        {
            // Arrange
            var dto = new CartDto { ProductId = 10, Quantity = 2 };

            _mockProductRepo
                .Setup(r => r.GetByIdAsync(dto.ProductId))
                .ReturnsAsync((Product)null);

            // Act
            var result = await _controller.AddToCart(dto);

            // Assert
            Assert.IsInstanceOf<NotFoundObjectResult>(result);
        }

        [Test]
        public async Task AddToCart_ShouldReturnBadRequest_WhenStockInsufficient()
        {
            // Arrange
            var dto = new CartDto { ProductId = 10, Quantity = 5 };
            var product = new Product { ProductId = 10, Name = "Phone", Stock = 2 };

            _mockProductRepo
                .Setup(r => r.GetByIdAsync(dto.ProductId))
                .ReturnsAsync(product);

            // Act
            var result = await _controller.AddToCart(dto);

            // Assert
            Assert.IsInstanceOf<BadRequestObjectResult>(result);
        }

        [Test]
        public async Task AddToCart_ShouldReturnOk_WhenProductAddedSuccessfully()
        {
            // Arrange
            var dto = new CartDto { ProductId = 10, Quantity = 1 };
            var product = new Product { ProductId = 10, Name = "Book", Stock = 10 };

            _mockProductRepo
                .Setup(r => r.GetByIdAsync(dto.ProductId))
                .ReturnsAsync(product);

            _mockCartRepo
                .Setup(r => r.AddToCartAsync("user123", dto.ProductId, dto.Quantity))
                .Returns(Task.CompletedTask);

            // Act
            var result = await _controller.AddToCart(dto);

            // Assert
            Assert.IsInstanceOf<OkObjectResult>(result);
            _mockCartRepo.Verify(r => r.AddToCartAsync("user123", dto.ProductId, dto.Quantity), Times.Once);
        }

        // ==================== UPDATE CART ====================
        [Test]
        public async Task UpdateCartItem_ShouldReturnNotFound_WhenProductMissing()
        {
            // Arrange
            var dto = new CartDto { ProductId = 10, Quantity = 3 };

            _mockProductRepo
                .Setup(r => r.GetByIdAsync(dto.ProductId))
                .ReturnsAsync((Product)null);

            // Act
            var result = await _controller.UpdateCartItem(1, dto);

            // Assert
            Assert.IsInstanceOf<NotFoundObjectResult>(result);
        }

        [Test]
        public async Task UpdateCartItem_ShouldReturnBadRequest_WhenInvalidQuantity()
        {
            // Arrange
            var dto = new CartDto { ProductId = 10, Quantity = 0 };

            // Act
            var result = await _controller.UpdateCartItem(1, dto);

            // Assert
            Assert.IsInstanceOf<BadRequestObjectResult>(result);
        }

        [Test]
        public async Task UpdateCartItem_ShouldReturnOk_WhenUpdatedSuccessfully()
        {
            // Arrange
            var dto = new CartDto { ProductId = 10, Quantity = 3 };
            var product = new Product { ProductId = 10, Stock = 10 };

            _mockProductRepo
                .Setup(r => r.GetByIdAsync(dto.ProductId))
                .ReturnsAsync(product);

            _mockCartRepo
                .Setup(r => r.UpdateCartItemAsync("user123", 1, dto.Quantity))
                .ReturnsAsync(true);

            // Act
            var result = await _controller.UpdateCartItem(1, dto);

            // Assert
            Assert.IsInstanceOf<OkObjectResult>(result);
            _mockCartRepo.Verify(r => r.UpdateCartItemAsync("user123", 1, dto.Quantity), Times.Once);
        }

        // ==================== REMOVE ITEM ====================
        [Test]
        public async Task RemoveItem_ShouldReturnNotFound_WhenCartItemMissing()
        {
            // Arrange
            _mockCartRepo
                .Setup(r => r.RemoveItemAsync("user123", 1))
                .ReturnsAsync(false);

            // Act
            var result = await _controller.RemoveItem(1);

            // Assert
            Assert.IsInstanceOf<NotFoundObjectResult>(result);
        }

        [Test]
        public async Task RemoveItem_ShouldReturnOk_WhenItemRemoved()
        {
            // Arrange
            _mockCartRepo
                .Setup(r => r.RemoveItemAsync("user123", 1))
                .ReturnsAsync(true);

            // Act
            var result = await _controller.RemoveItem(1);

            // Assert
            Assert.IsInstanceOf<OkObjectResult>(result);
        }

        // ==================== CLEAR CART ====================
        [Test]
        public async Task ClearCart_ShouldReturnOk_WhenClearedSuccessfully()
        {
            // Arrange
            _mockCartRepo
                .Setup(r => r.ClearCartAsync("user123"))
                .Returns(Task.CompletedTask);

            // Act
            var result = await _controller.ClearCart();

            // Assert
            Assert.IsInstanceOf<OkObjectResult>(result);
            _mockCartRepo.Verify(r => r.ClearCartAsync("user123"), Times.Once);
        }
    }
}
