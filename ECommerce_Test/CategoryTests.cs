using E_Commerce.Authentication;
using E_Commerce.Models;
using E_Commerce.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ECommerce_Test
{
    [TestFixture]
    public class CategoryRepositoryTests
    {
        private ApplicationDbContext _context;
        private CategoryRepository _categoryRepository;

        [SetUp]
        public void Setup()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(Guid.NewGuid().ToString())
                .ConfigureWarnings(x => x.Ignore(InMemoryEventId.TransactionIgnoredWarning))
                .Options;

            _context = new ApplicationDbContext(options);
            _categoryRepository = new CategoryRepository(_context);

            // Seed initial categories
            _context.Categories.AddRange(
                new Category { CategoryId = 1, Name = "Electronics" },
                new Category { CategoryId = 2, Name = "Stationery" }
            );

            _context.SaveChanges();
        }

        [TearDown]
        public void TearDown()
        {
            _context.Dispose();
        }

        [Test]
        public async Task GetAllAsync_ShouldReturnAllCategories()
        {
            var categories = await _categoryRepository.GetAllAsync();

            Assert.AreEqual(2, categories.Count());
        }

        [Test]
        public async Task GetByIdAsync_ShouldReturnCorrectCategory()
        {
            var category = await _categoryRepository.GetByIdAsync(1);

            Assert.NotNull(category);
            Assert.AreEqual("Electronics", category!.Name);
        }

        [Test]
        public async Task AddAsync_ShouldAddCategory()
        {
            var newCategory = new Category { Name = "Furniture" };

            await _categoryRepository.AddAsync(newCategory);

            var categories = await _categoryRepository.GetAllAsync();
            Assert.AreEqual(3, categories.Count());
            Assert.IsTrue(categories.Any(c => c.Name == "Furniture"));
        }

        [Test]
        public void AddAsync_ShouldThrow_WhenDuplicateCategoryName()
        {
            var duplicateCategory = new Category { Name = "Electronics" };

            var ex = Assert.ThrowsAsync<Exception>(async () =>
                await _categoryRepository.AddAsync(duplicateCategory)
            );

            Assert.That(ex!.Message, Is.EqualTo("Category 'Electronics' already exists."));
        }

        [Test]
        public async Task UpdateAsync_ShouldUpdateCategoryName()
        {
            var category = await _categoryRepository.GetByIdAsync(2);
            category!.Name = "Sports";

            await _categoryRepository.UpdateAsync(category);

            var updated = await _categoryRepository.GetByIdAsync(2);
            Assert.AreEqual("Sports", updated!.Name);
        }

        [Test]
        public void UpdateAsync_ShouldThrow_WhenDuplicateNameExists()
        {
            var category = new Category { CategoryId = 2, Name = "Electronics" };

            var ex = Assert.ThrowsAsync<Exception>(async () =>
                await _categoryRepository.UpdateAsync(category)
            );

            Assert.That(ex!.Message, Is.EqualTo("Another category with name 'Electronics' already exists."));
        }

        [Test]
        public async Task DeleteAsync_ShouldDeleteCategory()
        {
            await _categoryRepository.DeleteAsync(2);

            var category = await _categoryRepository.GetByIdAsync(2);
            Assert.Null(category);
        }

        [Test]
        public async Task DeleteAsync_ShouldThrow_WhenCategoryHasProducts()
        {
            // Arrange: Add a product linked to CategoryId = 1
            var product = new Product
            {
                ProductId = 1,
                Name = "Laptop",
                Description = "Test",
                Price = 1000,
                Stock = 5,
                SellerId = "s1",
                CategoryId = 1
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            // Act + Assert
            var ex = Assert.ThrowsAsync<Exception>(async () =>
                await _categoryRepository.DeleteAsync(1)
            );

            Assert.That(ex!.Message, Is.EqualTo("Cannot delete category because products are assigned to it."));
        }
    }
}
