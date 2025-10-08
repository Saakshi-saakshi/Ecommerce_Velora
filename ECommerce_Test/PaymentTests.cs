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
    public class PaymentRepositoryTests
    {
        private ApplicationDbContext _context;
        private PaymentRepository _paymentRepository;

        [SetUp]
        public void Setup()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(Guid.NewGuid().ToString())
                .ConfigureWarnings(x => x.Ignore(InMemoryEventId.TransactionIgnoredWarning))
                .Options;

            _context = new ApplicationDbContext(options);
            _paymentRepository = new PaymentRepository(_context);

            // Seed users
            var customer = new ApplicationUser
            {
                Id = "cust1",
                UserName = "cust@test.com",
                Email = "cust@test.com",
                FullName = "Test Customer"
            };
            var seller = new ApplicationUser
            {
                Id = "seller1",
                UserName = "seller@test.com",
                Email = "seller@test.com",
                FullName = "Test Seller"
            };
            _context.Users.AddRange(customer, seller);

            // Seed category
            var category = new Category { CategoryId = 1, Name = "Electronics" };
            _context.Categories.Add(category);

            // Seed product
            var product = new Product
            {
                ProductId = 1,
                Name = "Laptop",
                Description = "Test Laptop",
                Price = 1000,
                Stock = 5,
                CategoryId = 1,
                SellerId = "seller1"
            };
            _context.Products.Add(product);

            // Seed order
            var order = new Order
            {
                OrderId = 1,
                UserId = "cust1",
                TotalAmount = 1000,
                Status = "Pending",
                OrderItems = new List<OrderItem>
                {
                    new OrderItem { ProductId = 1, Quantity = 1, Price = 1000 }
                }
            };
            _context.Orders.Add(order);

            _context.SaveChanges();
        }

        [TearDown]
        public void TearDown()
        {
            _context.Dispose();
        }

        [Test]
        public async Task MakePaymentAsync_ShouldCreatePayment_AndMarkOrderPaid()
        {
            var payment = await _paymentRepository.MakePaymentAsync("cust1", 1);

            Assert.NotNull(payment);
            Assert.AreEqual("Paid", payment.Status);

            var order = await _context.Orders.FindAsync(1);
            Assert.AreEqual("Paid", order!.Status);
        }

        [Test]
        public void MakePaymentAsync_ShouldThrow_WhenOrderNotFound()
        {
            var ex = Assert.ThrowsAsync<InvalidOperationException>(async () =>
                await _paymentRepository.MakePaymentAsync("cust1", 99)
            );

            Assert.That(ex!.Message, Is.EqualTo("Order not found or does not belong to this customer."));
        }

        [Test]
        public async Task MakePaymentAsync_ShouldThrow_WhenOrderAlreadyPaid()
        {
            // Pay once
            await _paymentRepository.MakePaymentAsync("cust1", 1);

            // Pay again
            var ex = Assert.ThrowsAsync<InvalidOperationException>(async () =>
                await _paymentRepository.MakePaymentAsync("cust1", 1)
            );

            Assert.That(ex!.Message, Is.EqualTo("Order is already paid."));
        }

        [Test]
        public async Task GetPaymentsByCustomerAsync_ShouldReturnPayments()
        {
            await _paymentRepository.MakePaymentAsync("cust1", 1);

            var payments = await _paymentRepository.GetPaymentsByCustomerAsync("cust1");

            Assert.AreEqual(1, payments.Count());
            Assert.AreEqual("cust1", payments.First().Order.UserId);
        }

        [Test]
        public async Task GetAllPaymentsAsync_ShouldReturnAllPayments()
        {
            await _paymentRepository.MakePaymentAsync("cust1", 1);

            var payments = await _paymentRepository.GetAllPaymentsAsync();

            Assert.AreEqual(1, payments.Count());
            Assert.AreEqual(1000, payments.First().Amount);
        }

        [Test]
        public async Task GetPaymentsBySellerAsync_ShouldReturnPaymentsForSeller()
        {
            await _paymentRepository.MakePaymentAsync("cust1", 1);

            var payments = await _paymentRepository.GetPaymentsBySellerAsync("seller1");

            Assert.AreEqual(1, payments.Count());
            Assert.AreEqual("seller1", payments.First().Order.OrderItems.First().Product.SellerId);
        }

        [Test]
        public async Task GetPaymentsByOrderAsync_ShouldReturnPaymentsForOrder()
        {
            await _paymentRepository.MakePaymentAsync("cust1", 1);

            var payments = await _paymentRepository.GetPaymentsByOrderAsync(1);

            Assert.AreEqual(1, payments.Count());
            Assert.AreEqual(1, payments.First().OrderId);
        }
    }
}
