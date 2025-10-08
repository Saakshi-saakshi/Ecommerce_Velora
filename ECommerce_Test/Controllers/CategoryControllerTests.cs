using E_Commerce.Controllers;
using E_Commerce.DTOs;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using Moq;
using NUnit.Framework;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace E_Commerce.Tests.Controllers
{
    [TestFixture]
    public class CategoryControllerTests
    {
        private Mock<ICategoryRepository> _mockRepo;
        private Mock<ILogger<CategoryController>> _mockLogger;
        private CategoryController _controller;

        [SetUp]
        public void Setup()
        {
            _mockRepo = new Mock<ICategoryRepository>();
            _mockLogger = new Mock<ILogger<CategoryController>>();
            _controller = new CategoryController(_mockRepo.Object, _mockLogger.Object);
        }

        // ================== GET ALL ==================
        [Test]
        public async Task GetAll_ShouldReturnOk_WithListOfCategories()
        {
            // Arrange
            var categories = new List<Category>
            {
                new Category { CategoryId = 1, Name = "Electronics" },
                new Category { CategoryId = 2, Name = "Books" }
            };
            _mockRepo.Setup(r => r.GetAllAsync()).ReturnsAsync(categories);

            // Act
            var result = await _controller.GetAll();

            // Assert
            var okResult = result as OkObjectResult;
            Assert.IsNotNull(okResult);
            var dtos = okResult.Value as List<CategoryDto>;
            Assert.AreEqual(2, dtos.Count);
            Assert.AreEqual("Electronics", dtos[0].Name);
        }

        [Test]
        public async Task GetAll_ShouldReturnInternalServerError_OnException()
        {
            // Arrange
            _mockRepo.Setup(r => r.GetAllAsync()).ThrowsAsync(new System.Exception("DB error"));

            // Act
            var result = await _controller.GetAll();

            // Assert
            var objResult = result as ObjectResult;
            Assert.AreEqual(500, objResult?.StatusCode);
        }

        // ================== GET BY ID ==================
        [Test]
        public async Task GetById_ShouldReturnOk_WhenCategoryFound()
        {
            // Arrange
            var category = new Category { CategoryId = 1, Name = "Toys" };
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(category);

            // Act
            var result = await _controller.GetById(1);

            // Assert
            var okResult = result as OkObjectResult;
            Assert.IsNotNull(okResult);
            var dto = okResult.Value as CategoryDto;
            Assert.AreEqual("Toys", dto.Name);
        }

        [Test]
        public async Task GetById_ShouldReturnNotFound_WhenCategoryMissing()
        {
            // Arrange
            _mockRepo.Setup(r => r.GetByIdAsync(99)).ReturnsAsync((Category)null);

            // Act
            var result = await _controller.GetById(99);

            // Assert
            Assert.IsInstanceOf<NotFoundObjectResult>(result);
        }

        // ================== ADD ==================
        [Test]
        public async Task Add_ShouldReturnCreated_WhenNewCategoryAdded()
        {
            // Arrange
            var dto = new CategoryDto { Name = "Sports" };
            var existing = new List<Category>();
            _mockRepo.Setup(r => r.GetAllAsync()).ReturnsAsync(existing);
            _mockRepo.Setup(r => r.AddAsync(It.IsAny<Category>())).Returns(Task.CompletedTask);

            // Act
            var result = await _controller.Add(dto);

            // Assert
            var created = result as CreatedAtActionResult;
            Assert.IsNotNull(created);
            var returnedDto = created.Value as CategoryDto;
            Assert.AreEqual("Sports", returnedDto.Name);
        }

        [Test]
        public async Task Add_ShouldReturnConflict_WhenCategoryExists()
        {
            // Arrange
            var dto = new CategoryDto { Name = "Fashion" };
            var existing = new List<Category> { new Category { Name = "Fashion" } };
            _mockRepo.Setup(r => r.GetAllAsync()).ReturnsAsync(existing);

            // Act
            var result = await _controller.Add(dto);

            // Assert
            Assert.IsInstanceOf<ConflictObjectResult>(result);
        }

        [Test]
        public async Task Add_ShouldReturnBadRequest_WhenModelInvalid()
        {
            // Arrange
            var dto = new CategoryDto { Name = "" }; // invalid name
            _controller.ModelState.AddModelError("Name", "Required");

            // Act
            var result = await _controller.Add(dto);

            // Assert
            Assert.IsInstanceOf<BadRequestObjectResult>(result);
        }

        // ================== UPDATE ==================
        [Test]
        public async Task Update_ShouldReturnNoContent_WhenSuccessful()
        {
            // Arrange
            var dto = new CategoryDto { Name = "Updated" };
            var existing = new Category { CategoryId = 1, Name = "Old" };
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(existing);
            _mockRepo.Setup(r => r.GetAllAsync()).ReturnsAsync(new List<Category>());
            _mockRepo.Setup(r => r.UpdateAsync(existing)).Returns(Task.CompletedTask);

            // Act
            var result = await _controller.Update(1, dto);

            // Assert
            Assert.IsInstanceOf<NoContentResult>(result);
        }

        [Test]
        public async Task Update_ShouldReturnNotFound_WhenCategoryMissing()
        {
            // Arrange
            var dto = new CategoryDto { Name = "Test" };
            _mockRepo.Setup(r => r.GetByIdAsync(99)).ReturnsAsync((Category)null);

            // Act
            var result = await _controller.Update(99, dto);

            // Assert
            Assert.IsInstanceOf<NotFoundObjectResult>(result);
        }

        [Test]
        public async Task Update_ShouldReturnConflict_WhenDuplicateName()
        {
            // Arrange
            var dto = new CategoryDto { Name = "Books" };
            var existing = new Category { CategoryId = 1, Name = "Electronics" };
            var all = new List<Category> { new Category { CategoryId = 2, Name = "Books" } };

            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(existing);
            _mockRepo.Setup(r => r.GetAllAsync()).ReturnsAsync(all);

            // Act
            var result = await _controller.Update(1, dto);

            // Assert
            Assert.IsInstanceOf<ConflictObjectResult>(result);
        }

        // ================== DELETE ==================
        [Test]
        public async Task Delete_ShouldReturnNoContent_WhenSuccessful()
        {
            // Arrange
            var category = new Category { CategoryId = 1, Name = "Fashion" };
            _mockRepo.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(category);
            _mockRepo.Setup(r => r.DeleteAsync(1)).Returns(Task.CompletedTask);

            // Act
            var result = await _controller.Delete(1);

            // Assert
            Assert.IsInstanceOf<NoContentResult>(result);
        }

        [Test]
        public async Task Delete_ShouldReturnNotFound_WhenCategoryMissing()
        {
            // Arrange
            _mockRepo.Setup(r => r.GetByIdAsync(99)).ReturnsAsync((Category)null);

            // Act
            var result = await _controller.Delete(99);

            // Assert
            Assert.IsInstanceOf<NotFoundObjectResult>(result);
        }
    }
}
