using E_Commerce.Authentication;
using E_Commerce.Models;
using E_Commerce.Repositories;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ECommerce_Test
{

    [TestFixture]
    public class OrderRepositoryTests
    {
        private ApplicationDbContext _context;
        private OrderRepository _orderRepository;

        [SetUp]
        public void Setup()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(Guid.NewGuid().ToString()) // unique DB per test
                .ConfigureWarnings(x =>
                    x.Ignore(Microsoft.EntityFrameworkCore.Diagnostics.InMemoryEventId.TransactionIgnoredWarning))
                .Options;

            _context = new ApplicationDbContext(options);
            _orderRepository = new OrderRepository(_context);

            var seller = new ApplicationUser
            {
                Id = "seller1",
                UserName = "seller@test.com",
                Email = "seller@test.com",
                FullName = "Test Seller"
            };

            var customer = new ApplicationUser
            {
                Id = "cust1",
                UserName = "customer@test.com",
                Email = "customer@test.com",
                FullName = "Test Customer"
            };

            _context.Users.AddRange(seller, customer);

            var product = new Product
            {
                ProductId = 1,
                Name = "Laptop",
                Description = "Test Laptop",
                Price = 1000,
                Stock = 10,
                SellerId = "seller1"
            };

            _context.Products.Add(product);

            var cart = new ShoppingCart
            {
                UserId = "cust1",
                CartItems = new List<CartItem>
                {
                    new CartItem { ProductId = 1, Quantity = 2, Product = product }
                }
            };

            _context.ShoppingCarts.Add(cart);
            _context.SaveChanges();
        }

        [TearDown]
        public void TearDown()
        {
            _context.Dispose();
        }

        [Test]
        public async Task PlaceOrderAsync_ShouldCreateOrder_AndClearCart()
        {
            var order = await _orderRepository.PlaceOrderAsync("cust1");

            Assert.NotNull(order);
            Assert.AreEqual(1, order.OrderItems.Count);
            Assert.AreEqual(2000, order.TotalAmount); // 2 * 1000
            Assert.AreEqual("Pending", order.Status);

            var product = await _context.Products.FirstAsync();
            Assert.AreEqual(8, product.Stock);

            var cart = await _context.ShoppingCarts.Include(c => c.CartItems).FirstAsync(c => c.UserId == "cust1");
            Assert.IsEmpty(cart.CartItems);
        }

        [Test]
        public void PlaceOrderAsync_ShouldThrow_WhenCartEmpty()
        {
            var emptyCart = new ShoppingCart { UserId = "cust2" };
            _context.ShoppingCarts.Add(emptyCart);
            _context.SaveChanges();

            Assert.ThrowsAsync<InvalidOperationException>(async () =>
                await _orderRepository.PlaceOrderAsync("cust2")
            );
        }

        [Test]
        public async Task GetOrdersByCustomerAsync_ShouldReturnCustomerOrders()
        {
            await _orderRepository.PlaceOrderAsync("cust1");

            var orders = await _orderRepository.GetOrdersByCustomerAsync("cust1");

            Assert.AreEqual(1, orders.Count());
            Assert.AreEqual("cust1", orders.First().UserId);
        }

        [Test]
        public async Task GetOrdersBySellerAsync_ShouldReturnSellerOrders()
        {
            await _orderRepository.PlaceOrderAsync("cust1");

            var orders = await _orderRepository.GetOrdersBySellerAsync("seller1");

            Assert.AreEqual(1, orders.Count());
            Assert.AreEqual("seller1", orders.First().OrderItems.First().Product.SellerId);
        }

        [Test]
        public async Task GetAllOrdersAsync_ShouldReturnAllOrders()
        {
            await _orderRepository.PlaceOrderAsync("cust1");

            var orders = await _orderRepository.GetAllOrdersAsync();

            Assert.AreEqual(1, orders.Count());
        }

        [Test]
        public async Task GetOrderByIdAsync_ShouldReturnSpecificOrder()
        {
            var order = await _orderRepository.PlaceOrderAsync("cust1");

            var result = await _orderRepository.GetOrderByIdAsync(order.OrderId);

            Assert.NotNull(result);
            Assert.AreEqual(order.OrderId, result!.OrderId);
        }

        [Test]
        public async Task UpdateAsync_ShouldUpdateOrderStatus()
        {
            var order = await _orderRepository.PlaceOrderAsync("cust1");

            order.Status = "Shipped";
            await _orderRepository.UpdateAsync(order);

            var updated = await _context.Orders.FirstAsync(o => o.OrderId == order.OrderId);
            Assert.AreEqual("Shipped", updated.Status);
        }
    }
}
