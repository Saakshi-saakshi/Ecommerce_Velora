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
    public class PaymentControllerTests
    {
        private Mock<IPaymentRepository> _mockRepo;
        private Mock<ILogger<PaymentController>> _mockLogger;
        private PaymentController _controller;

        [SetUp]
        public void Setup()
        {
            _mockRepo = new Mock<IPaymentRepository>();
            _mockLogger = new Mock<ILogger<PaymentController>>();
            _controller = new PaymentController(_mockRepo.Object, _mockLogger.Object);

            var user = new ClaimsPrincipal(new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.NameIdentifier, "customer123"),
                new Claim(ClaimTypes.Role, "Customer")
            }, "mock"));

            _controller.ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext { User = user }
            };
        }

        // ================== MAKE PAYMENT ==================
        [Test]
        public async Task MakePayment_ShouldReturnOk_WhenPaymentSuccessful()
        {
            // Arrange
            var dto = new PaymentDto { OrderId = 10 };

            var payment = new Payment
            {
                PaymentId = 1,
                OrderId = 10,
                Amount = 1000,
                Status = "Paid",
                PaymentDate = DateTime.UtcNow
            };

            _mockRepo.Setup(r => r.MakePaymentAsync("customer123", 10))
                     .ReturnsAsync(payment);

            // Act
            var result = await _controller.MakePayment(dto);

            // Assert
            var ok = result as OkObjectResult;
            Assert.IsNotNull(ok, "Expected OkObjectResult");

            var value = ok.Value;
            var messageProp = value.GetType().GetProperty("message");
            var paymentProp = value.GetType().GetProperty("payment");

            Assert.IsNotNull(messageProp);
            Assert.AreEqual("Payment successful", messageProp.GetValue(value));
            Assert.IsNotNull(paymentProp.GetValue(value));
        }

        [Test]
        public async Task MakePayment_ShouldReturn500_WhenExceptionThrown()
        {
            // Arrange
            var dto = new PaymentDto { OrderId = 10 };
            _mockRepo.Setup(r => r.MakePaymentAsync("customer123", 10))
                     .ThrowsAsync(new Exception("DB failed"));

            // Act
            var result = await _controller.MakePayment(dto);

            // Assert
            var obj = result as ObjectResult;
            Assert.AreEqual(500, obj?.StatusCode);
            var detailProp = obj?.Value?.GetType().GetProperty("detail");
            Assert.AreEqual("DB failed", detailProp?.GetValue(obj.Value));
        }

        // ================== CUSTOMER PAYMENTS ==================
        [Test]
        public async Task GetMyPaymentsAsCustomer_ShouldReturnPaymentsList()
        {
            // Arrange
            var payments = new List<Payment>
            {
                new Payment
                {
                    PaymentId = 1,
                    OrderId = 100,
                    Amount = 500,
                    Status = "Paid",
                    PaymentDate = DateTime.UtcNow
                }
            };

            _mockRepo.Setup(r => r.GetPaymentsByCustomerAsync("customer123"))
                     .ReturnsAsync(payments);

            // Act
            var result = await _controller.GetMyPaymentsAsCustomer();

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<PaymentDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual(100, list[0].OrderId);
        }

        // ================== SELLER PAYMENTS ==================
        [Test]
        public async Task GetMyPaymentsAsSeller_ShouldReturnPayments()
        {
            // Arrange
            var sellerUser = new ClaimsPrincipal(new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.NameIdentifier, "seller123"),
                new Claim(ClaimTypes.Role, "Seller")
            }, "mock"));

            _controller.ControllerContext.HttpContext.User = sellerUser;

            var payments = new List<Payment>
            {
                new Payment
                {
                    PaymentId = 2,
                    OrderId = 200,
                    Amount = 1500,
                    Status = "Paid",
                    Order = new Order
                    {
                        User = new Authentication.ApplicationUser { FullName = "John Doe" }
                    }
                }
            };

            _mockRepo.Setup(r => r.GetPaymentsBySellerAsync("seller123"))
                     .ReturnsAsync(payments);

            // Act
            var result = await _controller.GetMyPaymentsAsSeller();

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<PaymentDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("John Doe", list[0].CustomerName);
        }

        // ================== ADMIN ALL PAYMENTS ==================
        [Test]
        public async Task GetAllPayments_ShouldReturnAllPayments()
        {
            // Arrange
            var payments = new List<Payment>
            {
                new Payment
                {
                    PaymentId = 1,
                    OrderId = 101,
                    Amount = 1200,
                    Status = "Paid",
                    Order = new Order { User = new Authentication.ApplicationUser { FullName = "Alice" } }
                },
                new Payment
                {
                    PaymentId = 2,
                    OrderId = 102,
                    Amount = 2200,
                    Status = "Paid",
                    Order = new Order { User = new Authentication.ApplicationUser { FullName = "Bob" } }
                }
            };

            _mockRepo.Setup(r => r.GetAllPaymentsAsync()).ReturnsAsync(payments);

            // Act
            var result = await _controller.GetAllPayments();

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<PaymentDto>;
            Assert.AreEqual(2, list.Count);
        }

        // ================== ADMIN FILTERS ==================
        [Test]
        public async Task GetPaymentsByCustomerId_ShouldReturnFilteredPayments()
        {
            // Arrange
            var payments = new List<Payment>
            {
                new Payment
                {
                    PaymentId = 3,
                    OrderId = 201,
                    Amount = 800,
                    Status = "Paid",
                    Order = new Order { User = new Authentication.ApplicationUser { FullName = "John Doe" } }
                }
            };

            _mockRepo.Setup(r => r.GetPaymentsByCustomerAsync("cust001"))
                     .ReturnsAsync(payments);

            // Act
            var result = await _controller.GetPaymentsByCustomerId("cust001");

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<PaymentDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("John Doe", list[0].CustomerName);
        }

        [Test]
        public async Task GetPaymentsBySellerId_ShouldReturnFilteredPayments()
        {
            // Arrange
            var payments = new List<Payment>
            {
                new Payment
                {
                    PaymentId = 4,
                    OrderId = 300,
                    Amount = 900,
                    Status = "Paid",
                    Order = new Order { User = new Authentication.ApplicationUser { FullName = "SellerUser" } }
                }
            };

            _mockRepo.Setup(r => r.GetPaymentsBySellerAsync("seller001"))
                     .ReturnsAsync(payments);

            // Act
            var result = await _controller.GetPaymentsBySellerId("seller001");

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<PaymentDto>;
            Assert.AreEqual(1, list.Count);
        }

        [Test]
        public async Task GetPaymentsByOrderId_ShouldReturnPayments()
        {
            // Arrange
            var payments = new List<Payment>
            {
                new Payment
                {
                    PaymentId = 5,
                    OrderId = 400,
                    Amount = 1300,
                    Status = "Paid",
                    Order = new Order { User = new Authentication.ApplicationUser { FullName = "John Doe" } }
                }
            };

            _mockRepo.Setup(r => r.GetPaymentsByOrderAsync(400))
                     .ReturnsAsync(payments);

            // Act
            var result = await _controller.GetPaymentsByOrderId(400);

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<PaymentDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("John Doe", list[0].CustomerName);
        }

        [Test]
        public async Task GetPaymentsByCustomerName_ShouldReturnMatchingResults()
        {
            // Arrange
            var payments = new List<Payment>
            {
                new Payment
                {
                    PaymentId = 6,
                    OrderId = 500,
                    Amount = 1000,
                    Status = "Paid",
                    Order = new Order { User = new Authentication.ApplicationUser { FullName = "Alice Johnson" } }
                },
                new Payment
                {
                    PaymentId = 7,
                    OrderId = 501,
                    Amount = 800,
                    Status = "Paid",
                    Order = new Order { User = new Authentication.ApplicationUser { FullName = "Bob Lee" } }
                }
            };

            _mockRepo.Setup(r => r.GetAllPaymentsAsync()).ReturnsAsync(payments);

            // Act
            var result = await _controller.GetPaymentsByCustomerName("Alice");

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<PaymentDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("Alice Johnson", list[0].CustomerName);
        }

        [Test]
        public async Task GetPaymentsBySellerName_ShouldReturnMatchingResults()
        {
            // Arrange
            var payments = new List<Payment>
            {
                new Payment
                {
                    PaymentId = 8,
                    OrderId = 600,
                    Amount = 1100,
                    Status = "Paid",
                    Order = new Order
                    {
                        User = new Authentication.ApplicationUser { FullName = "Customer One" },
                        OrderItems = new List<OrderItem>
                        {
                            new OrderItem
                            {
                                Product = new Product
                                {
                                    Seller = new Authentication.ApplicationUser { FullName = "TechStore" }
                                }
                            }
                        }
                    }
                }
            };

            _mockRepo.Setup(r => r.GetAllPaymentsAsync()).ReturnsAsync(payments);

            // Act
            var result = await _controller.GetPaymentsBySellerName("Tech");

            // Assert
            var ok = result as OkObjectResult;
            var list = ok.Value as List<PaymentDto>;
            Assert.AreEqual(1, list.Count);
            Assert.AreEqual("Customer One", list[0].CustomerName);
        }
    }
}
