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
    public class CartRepositoryTests
    {
        private ApplicationDbContext _context;
        private CartRepository _cartRepository;

        [SetUp]
        public void Setup()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(Guid.NewGuid().ToString())
                .ConfigureWarnings(x => x.Ignore(InMemoryEventId.TransactionIgnoredWarning))
                .Options;

            _context = new ApplicationDbContext(options);
            _cartRepository = new CartRepository(_context);

            // Seed a seller
            var seller = new ApplicationUser
            {
                Id = "seller1",
                UserName = "seller@test.com",
                Email = "seller@test.com",
                FullName = "Test Seller"
            };
            _context.Users.Add(seller);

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

            _context.SaveChanges();
        }

        [TearDown]
        public void TearDown()
        {
            _context.Dispose();
        }

        [Test]
        public async Task GetCartByUserIdAsync_ShouldReturnEmptyCart_WhenNoneExists()
        {
            var cart = await _cartRepository.GetCartByUserIdAsync("cust1");
            Assert.Null(cart);
        }

        [Test]
        public async Task AddToCartAsync_ShouldAddNewItem()
        {
            await _cartRepository.AddToCartAsync("cust1", 1, 2);

            var cart = await _cartRepository.GetCartByUserIdAsync("cust1");

            Assert.NotNull(cart);
            Assert.AreEqual(1, cart!.CartItems.Count);
            Assert.AreEqual(2, cart.CartItems.First().Quantity);
        }

        [Test]
        public async Task AddToCartAsync_ShouldIncreaseQuantity_WhenItemAlreadyExists()
        {
            await _cartRepository.AddToCartAsync("cust1", 1, 2);
            await _cartRepository.AddToCartAsync("cust1", 1, 2);

            var cart = await _cartRepository.GetCartByUserIdAsync("cust1");

            Assert.AreEqual(1, cart!.CartItems.Count);
            Assert.AreEqual(4, cart.CartItems.First().Quantity);
        }

        [Test]
        public void AddToCartAsync_ShouldThrow_WhenQuantityInvalid()
        {
            var ex = Assert.ThrowsAsync<Exception>(async () =>
                await _cartRepository.AddToCartAsync("cust1", 1, 0)
            );

            Assert.That(ex!.Message, Is.EqualTo("Quantity must be at least 1"));
        }

        [Test]
        public void AddToCartAsync_ShouldThrow_WhenProductNotFound()
        {
            var ex = Assert.ThrowsAsync<Exception>(async () =>
                await _cartRepository.AddToCartAsync("cust1", 99, 1)
            );

            Assert.That(ex!.Message, Is.EqualTo("Product not found"));
        }

        [Test]
        public void AddToCartAsync_ShouldThrow_WhenStockInsufficient()
        {
            var ex = Assert.ThrowsAsync<Exception>(async () =>
                await _cartRepository.AddToCartAsync("cust1", 1, 10)
            );

            Assert.That(ex!.Message, Does.Contain("Not enough stock"));
        }

        [Test]
        public async Task UpdateCartItemAsync_ShouldUpdateQuantity()
        {
            await _cartRepository.AddToCartAsync("cust1", 1, 2);
            var cart = await _cartRepository.GetCartByUserIdAsync("cust1");
            var item = cart!.CartItems.First();

            var result = await _cartRepository.UpdateCartItemAsync("cust1", item.CartItemId, 3);

            Assert.True(result);
            var updatedCart = await _cartRepository.GetCartByUserIdAsync("cust1");
            Assert.AreEqual(3, updatedCart!.CartItems.First().Quantity);
        }

        [Test]
        public void UpdateCartItemAsync_ShouldThrow_WhenQuantityInvalid()
        {
            Assert.ThrowsAsync<Exception>(async () =>
                await _cartRepository.UpdateCartItemAsync("cust1", 1, 0)
            );
        }

        [Test]
        public async Task UpdateCartItemAsync_ShouldReturnFalse_WhenItemNotFound()
        {
            var result = await _cartRepository.UpdateCartItemAsync("cust1", 99, 2);
            Assert.False(result);
        }

        [Test]
        public async Task RemoveItemAsync_ShouldRemoveItem()
        {
            await _cartRepository.AddToCartAsync("cust1", 1, 2);
            var cart = await _cartRepository.GetCartByUserIdAsync("cust1");
            var item = cart!.CartItems.First();

            var result = await _cartRepository.RemoveItemAsync("cust1", item.CartItemId);

            Assert.True(result);
            var updatedCart = await _cartRepository.GetCartByUserIdAsync("cust1");
            Assert.IsEmpty(updatedCart!.CartItems);
        }

        [Test]
        public async Task RemoveItemAsync_ShouldReturnFalse_WhenItemNotFound()
        {
            var result = await _cartRepository.RemoveItemAsync("cust1", 99);
            Assert.False(result);
        }

        [Test]
        public async Task ClearCartAsync_ShouldRemoveAllItems()
        {
            await _cartRepository.AddToCartAsync("cust1", 1, 2);
            await _cartRepository.AddToCartAsync("cust1", 1, 1);

            await _cartRepository.ClearCartAsync("cust1");

            var cart = await _cartRepository.GetCartByUserIdAsync("cust1");
            Assert.NotNull(cart);
            Assert.IsEmpty(cart!.CartItems);
        }
    }
}
