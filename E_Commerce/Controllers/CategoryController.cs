using E_Commerce.DTOs;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;

namespace E_Commerce.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoryController : ControllerBase
    {
        private readonly ICategoryRepository _categoryRepository;
        private readonly ILogger<CategoryController> _logger;

        public CategoryController(ICategoryRepository categoryRepository, ILogger<CategoryController> logger)
        {
            _categoryRepository = categoryRepository;
            _logger = logger;
        }

        //  GET: api/category
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                _logger.LogInformation("Fetching all categories...");
                var categories = await _categoryRepository.GetAllAsync();

                var dtos = categories.Select(c => new CategoryDto
                {
                    CategoryId = c.CategoryId,
                    Name = c.Name
                }).ToList();

                _logger.LogInformation("Fetched {Count} categories", dtos.Count);
                return Ok(dtos);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching categories");
                return StatusCode(500, new { message = "Error fetching categories", detail = ex.Message });
            }
        }

        //  GET: api/category/{id}
        [AllowAnonymous]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                _logger.LogInformation("Fetching category with ID {Id}", id);
                var category = await _categoryRepository.GetByIdAsync(id);
                if (category == null)
                {
                    _logger.LogWarning("Category {Id} not found", id);
                    return NotFound(new { message = "Category not found" });
                }

                var dto = new CategoryDto
                {
                    CategoryId = category.CategoryId,
                    Name = category.Name
                };

                return Ok(dto);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching category {Id}", id);
                return StatusCode(500, new { message = "Error fetching category", detail = ex.Message });
            }
        }

        //  POST: api/category
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> Add([FromBody] CategoryDto dto)
        {
            try
            {
                if (!ModelState.IsValid) return BadRequest(ModelState);

                _logger.LogInformation("Attempting to add new category {Name}", dto.Name);

                // 🔹 Prevent duplicate names
                var categories = await _categoryRepository.GetAllAsync();
                if (categories.Any(c => c.Name.ToLower() == dto.Name.ToLower()))
                {
                    _logger.LogWarning("Category {Name} already exists", dto.Name);
                    return Conflict(new { message = $"Category '{dto.Name}' already exists." });
                }

                var category = new Category
                {
                    Name = dto.Name
                };

                await _categoryRepository.AddAsync(category);
                dto.CategoryId = category.CategoryId;

                _logger.LogInformation("Category {Id} added successfully", category.CategoryId);
                return CreatedAtAction(nameof(GetById), new { id = category.CategoryId }, dto);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error adding category {Name}", dto.Name);
                return StatusCode(500, new { message = "Error adding category", detail = ex.Message });
            }
        }

        //  PUT: api/category/{id}
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] CategoryDto dto)
        {
            try
            {
                if (!ModelState.IsValid) return BadRequest(ModelState);

                _logger.LogInformation("Attempting to update category {Id}", id);

                var existing = await _categoryRepository.GetByIdAsync(id);
                if (existing == null)
                {
                    _logger.LogWarning("Category {Id} not found for update", id);
                    return NotFound(new { message = "Category not found" });
                }

                // 🔹 Prevent duplicates when updating
                var categories = await _categoryRepository.GetAllAsync();
                if (categories.Any(c => c.Name.ToLower() == dto.Name.ToLower() && c.CategoryId != id))
                {
                    _logger.LogWarning("Duplicate category name {Name} attempted for update", dto.Name);
                    return Conflict(new { message = $"Category '{dto.Name}' already exists." });
                }

                existing.Name = dto.Name;
                await _categoryRepository.UpdateAsync(existing);

                _logger.LogInformation("Category {Id} updated successfully", id);
                return NoContent();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating category {Id}", id);
                return StatusCode(500, new { message = "Error updating category", detail = ex.Message });
            }
        }

        //  DELETE: api/category/{id}
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                _logger.LogInformation("Attempting to delete category {Id}", id);

                var existing = await _categoryRepository.GetByIdAsync(id);
                if (existing == null)
                {
                    _logger.LogWarning("Category {Id} not found for deletion", id);
                    return NotFound(new { message = "Category not found" });
                }

                await _categoryRepository.DeleteAsync(id);

                _logger.LogInformation("Category {Id} deleted successfully", id);
                return NoContent();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting category {Id}", id);
                return StatusCode(500, new { message = "Error deleting category", detail = ex.Message });
            }
        }
    }
}
