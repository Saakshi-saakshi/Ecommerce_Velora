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
    public class OrderControllerTests
    {
        private Mock<IOrderRepository> _mockRepo;
        private Mock<ILogger<OrderController>> _mockLogger;
        private OrderController _controller;

        [SetUp]
        public void Setup()
        {
            _mockRepo = new Mock<IOrderRepository>();
            _mockLogger = new Mock<ILogger<OrderController>>();
            _controller = new OrderController(_mockRepo.Object, _mockLogger.Object);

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

            _controller.ControllerContext.HttpContext.Request.Scheme = "http";
            _controller.ControllerContext.HttpContext.Request.Host = new HostString("localhost");
        }

        // ================== PLACE ORDER ==================
        [Test]
        public async Task PlaceOrder_ShouldReturnOk_WhenOrderPlacedSuccessfully()
        {
            // Arrange
            var order = new Order
            {
                OrderId = 1,
                OrderDate = DateTime.UtcNow,
                TotalAmount = 2500,
                Status = "Pending",
                OrderItems = new List<OrderItem>
                {
                    new OrderItem
                    {
                        ProductId = 10,
                        ProductName = "Laptop",
                        Quantity = 1,
                        Price = 2500,
                        Product = new Product
                        {
                            ImageUrl = "/images/laptop.jpg",
                            Seller = new Authentication.ApplicationUser { FullName = "TechStore" }
                        }
                    }
                }
            };

            _mockRepo.Setup(r => r.PlaceOrderAsync("customer123")).ReturnsAsync(order);

            var dto = new PlaceOrderDto { ShippingAddress = "Street 1", PaymentMethod = "COD" };

            // Act
            var result = await _controller.PlaceOrder(dto);

            // Assert
            var ok = result as OkObjectResult;
            Assert.IsNotNull(ok, "Expected OkObjectResult");

            // Instead of dynamic, safely deserialize into a dictionary for flexible property access
            var response = ok.Value as IDictionary<string, object>;
            if (response != null)
            {
                Assert.AreEqual("Order placed successfully", response["message"]);
                Assert.AreEqual("COD", response["paymentMethod"]);
            }
            else
            {
                // fallback: try anonymous type access if controller returns a typed object
                var responseObj = ok.Value;
                var messageProp = responseObj.GetType().GetProperty("message") ??
                                  responseObj.GetType().GetProperty("Message");
                var payProp = responseObj.GetType().GetProperty("paymentMethod") ??
                              responseObj.GetType().GetProperty("PaymentMethod");

                Assert.IsNotNull(messageProp, "message property not found in response");
                Assert.IsNotNull(payProp, "paymentMethod property not found in response");

                Assert.AreEqual("Order placed successfully", messageProp.GetValue(responseObj));
                Assert.AreEqual("COD", payProp.GetValue(responseObj));
            }
        }

        [Test]
        public async Task PlaceOrder_ShouldReturn500_WhenExceptionThrown()
        {
            // Arrange
            _mockRepo.Setup(r => r.PlaceOrderAsync("customer123")).ThrowsAsync(new Exception("DB failed"));

            var dto = new PlaceOrderDto();

            // Act
            var result = await _controller.PlaceOrder(dto);

            // Assert
            var obj = result as ObjectResult;
            Assert.AreEqual(500, obj?.StatusCode);
        }

        // ================== GET CUSTOMER ORDERS ==================
        [Test]
        public async Task GetMyOrdersAsCustomer_ShouldReturnOrdersList()
        {
            // Arrange
            var orders = new List<Order>
            {
                new Order
                {
                    OrderId = 1,
                    TotalAmount = 500,
                    OrderItems = new List<OrderItem> { new OrderItem { ProductId = 10, ProductName = "Book", Quantity = 2, Price = 250 } },
                    User = new Authentication.ApplicationUser { FullName = "John Doe" }
                }
            };
            _mockRepo.Setup(r => r.GetOrdersByCustomerAsync("customer123")).ReturnsAsync(orders);

            // Act
            var result = await _controller.GetMyOrdersAsCustomer();

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<OrderDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("Book", list[0].Items[0].ProductName);
        }

        // ================== GET SELLER ORDERS ==================
        [Test]
        public async Task GetMyOrdersAsSeller_ShouldReturnOrdersForSeller()
        {
            // Arrange
            var sellerUser = new ClaimsPrincipal(new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.NameIdentifier, "seller123"),
                new Claim(ClaimTypes.Role, "Seller")
            }, "mock"));

            _controller.ControllerContext.HttpContext.User = sellerUser;

            var orders = new List<Order>
            {
                new Order
                {
                    OrderId = 2,
                    OrderItems = new List<OrderItem> { new OrderItem { ProductId = 11, ProductName = "Phone" } },
                    User = new Authentication.ApplicationUser { FullName = "Customer One" }
                }
            };
            _mockRepo.Setup(r => r.GetOrdersBySellerAsync("seller123")).ReturnsAsync(orders);

            // Act
            var result = await _controller.GetMyOrdersAsSeller();

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<OrderDto>;
            Assert.AreEqual("Phone", list[0].Items[0].ProductName);
        }

        // ================== GET ALL (ADMIN) ==================
        [Test]
        public async Task GetAllOrders_ShouldReturnAllOrders()
        {
            // Arrange
            var orders = new List<Order>
            {
                new Order { OrderId = 1, TotalAmount = 1000, OrderItems = new List<OrderItem>() },
                new Order { OrderId = 2, TotalAmount = 2000, OrderItems = new List<OrderItem>() }
            };

            _mockRepo.Setup(r => r.GetAllOrdersAsync()).ReturnsAsync(orders);

            // Act
            var result = await _controller.GetAllOrders();

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<OrderDto>;
            Assert.AreEqual(2, list.Count);
        }

        // ================== FILTERS (Admin) ==================
        [Test]
        public async Task GetOrdersByCustomerId_ShouldReturnOrders()
        {
            // Arrange
            var orders = new List<Order> { new Order { OrderId = 3, OrderItems = new List<OrderItem>() } };
            _mockRepo.Setup(r => r.GetOrdersByCustomerAsync("cust99")).ReturnsAsync(orders);

            // Act
            var result = await _controller.GetOrdersByCustomerId("cust99");

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<OrderDto>;
            Assert.AreEqual(1, list.Count);
        }

        [Test]
        public async Task GetOrdersByCustomerName_ShouldReturnFilteredOrders()
        {
            // Arrange
            var orders = new List<Order>
            {
                new Order { OrderId = 1, User = new Authentication.ApplicationUser { FullName = "John Doe" }, OrderItems = new List<OrderItem>() },
                new Order { OrderId = 2, User = new Authentication.ApplicationUser { FullName = "Jane Smith" }, OrderItems = new List<OrderItem>() }
            };

            _mockRepo.Setup(r => r.GetAllOrdersAsync()).ReturnsAsync(orders);

            // Act
            var result = await _controller.GetOrdersByCustomerName("John");

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<OrderDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("John Doe", list[0].CustomerName);
        }

        [Test]
        public async Task GetOrdersBySellerName_ShouldReturnFilteredOrders()
        {
            // Arrange
            var orders = new List<Order>
            {
                new Order
                {
                    OrderId = 1,
                    OrderItems = new List<OrderItem>
                    {
                        new OrderItem
                        {
                            Product = new Product
                            {
                                Seller = new Authentication.ApplicationUser { FullName = "TechShop" }
                            }
                        }
                    }
                }
            };

            _mockRepo.Setup(r => r.GetAllOrdersAsync()).ReturnsAsync(orders);

            // Act
            var result = await _controller.GetOrdersBySellerName("Tech");

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<OrderDto>;
            Assert.AreEqual(1, list.Count);
        }

        [Test]
        public async Task GetOrdersByProductId_ShouldReturnOrders()
        {
            // Arrange
            var orders = new List<Order> { new Order { OrderId = 5, OrderItems = new List<OrderItem>() } };
            _mockRepo.Setup(r => r.GetOrdersByProductAsync(10)).ReturnsAsync(orders);

            // Act
            var result = await _controller.GetOrdersByProductId(10);

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<OrderDto>;
            Assert.AreEqual(1, list.Count);
        }

        [Test]
        public async Task GetOrdersBySellerId_ShouldReturnOrders()
        {
            // Arrange
            var orders = new List<Order> { new Order { OrderId = 6, OrderItems = new List<OrderItem>() } };
            _mockRepo.Setup(r => r.GetOrdersBySellerAsync("seller001")).ReturnsAsync(orders);

            // Act
            var result = await _controller.GetOrdersBySellerId("seller001");

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<OrderDto>;
            Assert.AreEqual(1, list.Count);
        }
    }
}
