using E_Commerce.Authentication;
using E_Commerce.Models;
using E_Commerce.Repositories;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using NUnit.Framework;
using Microsoft.EntityFrameworkCore.Diagnostics;

namespace ECommerce_Test
{
    [TestFixture]
    public class ProductRepositoryTests
    {
        private ApplicationDbContext _context;
        private ProductRepository _productRepository;

        [SetUp]
        public void Setup()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(Guid.NewGuid().ToString())
                .ConfigureWarnings(x => x.Ignore(InMemoryEventId.TransactionIgnoredWarning))
                .Options;

            _context = new ApplicationDbContext(options);
            _productRepository = new ProductRepository(_context);

            // Seed Seller
            var seller = new ApplicationUser
            {
                Id = "seller1",
                UserName = "seller@test.com",
                Email = "seller@test.com",
                FullName = "Test Seller"
            };

            _context.Users.Add(seller);

            // Seed Category
            var category = new Category { CategoryId = 1, Name = "Electronics" };
            _context.Categories.Add(category);

            // Seed Product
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
        public async Task GetAllAsync_ShouldReturnAllProducts()
        {
            var products = await _productRepository.GetAllAsync();

            Assert.AreEqual(1, products.Count());
        }

        [Test]
        public async Task GetByIdAsync_ShouldReturnCorrectProduct()
        {
            var product = await _productRepository.GetByIdAsync(1);

            Assert.NotNull(product);
            Assert.AreEqual("Laptop", product!.Name);
        }

        [Test]
        public async Task GetByCategoryAsync_ShouldReturnProductsOfThatCategory()
        {
            var products = await _productRepository.GetByCategoryAsync(1);

            Assert.AreEqual(1, products.Count());
            Assert.AreEqual("Electronics", products.First().Category.Name);
        }

        [Test]
        public async Task GetBySellerAsync_ShouldReturnProductsOfThatSeller()
        {
            var products = await _productRepository.GetBySellerAsync("seller1");

            Assert.AreEqual(1, products.Count());
            Assert.AreEqual("seller1", products.First().SellerId);
        }

        [Test]
        public async Task AddAsync_ShouldAddProduct()
        {
            var newProduct = new Product
            {
                Name = "Phone",
                Description = "Test Phone",
                Price = 500,
                Stock = 10,
                CategoryId = 1,
                SellerId = "seller1"
            };

            await _productRepository.AddAsync(newProduct);

            var products = await _productRepository.GetAllAsync();
            Assert.AreEqual(2, products.Count());
            Assert.IsTrue(products.Any(p => p.Name == "Phone"));
        }

        [Test]
        public void AddAsync_ShouldThrow_WhenInvalidPrice()
        {
            var newProduct = new Product
            {
                Name = "Phone",
                Description = "Invalid Product",
                Price = 0,
                Stock = 5,
                CategoryId = 1,
                SellerId = "seller1"
            };

            var ex = Assert.ThrowsAsync<Exception>(async () =>
                await _productRepository.AddAsync(newProduct)
            );

            Assert.That(ex!.Message, Is.EqualTo("Price must be greater than zero"));
        }

        [Test]
        public void AddAsync_ShouldThrow_WhenInvalidStock()
        {
            var newProduct = new Product
            {
                Name = "Phone",
                Description = "Invalid Product",
                Price = 500,
                Stock = -1,
                CategoryId = 1,
                SellerId = "seller1"
            };

            var ex = Assert.ThrowsAsync<Exception>(async () =>
                await _productRepository.AddAsync(newProduct)
            );

            Assert.That(ex!.Message, Is.EqualTo("Stock cannot be negative"));
        }

        [Test]
        public async Task UpdateAsync_ShouldUpdateProduct()
        {
            var product = await _productRepository.GetByIdAsync(1);
            product!.Name = "Gaming Laptop";

            await _productRepository.UpdateAsync(product);

            var updated = await _productRepository.GetByIdAsync(1);
            Assert.AreEqual("Gaming Laptop", updated!.Name);
        }

        [Test]
        public void UpdateAsync_ShouldThrow_WhenInvalidPrice()
        {
            var product = new Product
            {
                ProductId = 1,
                Name = "Laptop",
                Description = "Test",
                Price = 0,
                Stock = 5,
                CategoryId = 1,
                SellerId = "seller1"
            };

            var ex = Assert.ThrowsAsync<Exception>(async () =>
                await _productRepository.UpdateAsync(product)
            );

            Assert.That(ex!.Message, Is.EqualTo("Price must be greater than zero"));
        }

        [Test]
        public async Task DeleteAsync_ShouldDeleteProduct()
        {
            await _productRepository.DeleteAsync(1);

            var product = await _productRepository.GetByIdAsync(1);
            Assert.Null(product);
        }

        [Test]
        public async Task DeleteAsync_ShouldThrow_WhenProductHasOrderItems()
        {
            // Arrange: Add an order item linked to product 1
            var orderItem = new OrderItem
            {
                OrderItemId = 1,
                ProductId = 1,
                Quantity = 1,
                Price = 1000
            };

            _context.OrderItems.Add(orderItem);
            await _context.SaveChangesAsync();

            // Act + Assert
            var ex = Assert.ThrowsAsync<Exception>(async () =>
                await _productRepository.DeleteAsync(1)
            );

            Assert.That(ex!.Message, Is.EqualTo("Cannot delete product because it is linked to existing orders."));
        }
    }
}
