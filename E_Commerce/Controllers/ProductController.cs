//using E_Commerce.DTOs;
//using E_Commerce.Models;
//using E_Commerce.Repositories.Interfaces;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;
//using System.Security.Claims;

//namespace E_Commerce.Controllers
//{
//    [Route("api/[controller]")]
//    [ApiController]
//    public class ProductController : ControllerBase
//    {
//        private readonly IProductRepository _productRepository;
//        private readonly ILogger<ProductController> _logger;

//        public ProductController(IProductRepository productRepository, ILogger<ProductController> logger)
//        {
//            _productRepository = productRepository;
//            _logger = logger;
//        }

//        // GET: api/product (Customer - only active products)
//        [HttpGet]
//        [AllowAnonymous]
//        public async Task<ActionResult<IEnumerable<ProductReadDto>>> GetProducts()
//        {
//            var products = await _productRepository.GetAllForCustomerAsync();

//            var baseUrl = $"{Request.Scheme}://{Request.Host}";
//            var dtos = products.Select(p => new ProductReadDto
//            {
//                ProductId = p.ProductId,
//                Name = p.Name,
//                Description = p.Description,
//                Price = p.Price,
//                Stock = p.Stock,
//                IsOutOfStock = p.Stock == 0,
//                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
//                CategoryId = p.CategoryId,
//                CategoryName = p.Category?.Name,
//                SellerName = p.Seller?.SellerName
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/product/category/name/{categoryName}
//        [HttpGet("category/name/{categoryName}")]
//        [AllowAnonymous]
//        public async Task<IActionResult> GetByCategoryName(string categoryName)
//        {
//            var products = await _productRepository.GetByCategoryNameAsync(categoryName);

//            var baseUrl = $"{Request.Scheme}://{Request.Host}";
//            var dtos = products.Select(p => new ProductReadDto
//            {
//                ProductId = p.ProductId,
//                Name = p.Name,
//                Description = p.Description,
//                Price = p.Price,
//                Stock = p.Stock,
//                IsOutOfStock = p.Stock == 0,
//                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
//                CategoryId = p.CategoryId,
//                CategoryName = p.Category?.Name,
//                SellerName = p.Seller?.SellerName
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/product/seller (Seller only)
//        [HttpGet("seller")]
//        [Authorize(Roles = "Seller")]
//        public async Task<IActionResult> GetSellerProducts()
//        {
//            var sellerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//            if (string.IsNullOrEmpty(sellerId)) return Unauthorized();

//            var products = await _productRepository.GetAllForSellerAsync(sellerId, includeInactive: true);

//            var baseUrl = $"{Request.Scheme}://{Request.Host}";
//            var dtos = products.Select(p => new ProductReadDto
//            {
//                ProductId = p.ProductId,
//                Name = p.Name,
//                Description = p.Description,
//                Price = p.Price,
//                Stock = p.Stock,
//                IsOutOfStock = p.Stock == 0,
//                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
//                CategoryId = p.CategoryId,
//                CategoryName = p.Category?.Name,
//                SellerName = p.Seller?.SellerName
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/product/{id}
//        [HttpGet("{id}")]
//        [AllowAnonymous]
//        public async Task<ActionResult<ProductReadDto>> GetProduct(int id)
//        {
//            var p = await _productRepository.GetByIdAsync(id);
//            if (p == null || !p.IsActive)
//                return NotFound(new { message = "Product not found or inactive" });

//            var baseUrl = $"{Request.Scheme}://{Request.Host}";
//            var dto = new ProductReadDto
//            {
//                ProductId = p.ProductId,
//                Name = p.Name,
//                Description = p.Description,
//                Price = p.Price,
//                Stock = p.Stock,
//                IsOutOfStock = p.Stock == 0,
//                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
//                CategoryId = p.CategoryId,
//                CategoryName = p.Category?.Name,
//                SellerName = p.Seller?.SellerName
//            };

//            return Ok(dto);
//        }

//        // GET: api/product/name/{name}
//        [HttpGet("name/{name}")]
//        [AllowAnonymous]
//        public async Task<IActionResult> GetByName(string name)
//        {
//            var products = await _productRepository.GetByNameAsync(name);
//            var baseUrl = $"{Request.Scheme}://{Request.Host}";
//            var dtos = products.Select(p => new ProductReadDto
//            {
//                ProductId = p.ProductId,
//                Name = p.Name,
//                Description = p.Description,
//                Price = p.Price,
//                Stock = p.Stock,
//                IsOutOfStock = p.Stock == 0,
//                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
//                CategoryId = p.CategoryId,
//                CategoryName = p.Category?.Name,
//                SellerName = p.Seller?.SellerName
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/product/category/{categoryId}
//        [HttpGet("category/{categoryId}")]
//        [AllowAnonymous]
//        public async Task<IActionResult> GetByCategory(int categoryId)
//        {
//            var products = await _productRepository.GetByCategoryAsync(categoryId);
//            var baseUrl = $"{Request.Scheme}://{Request.Host}";
//            var dtos = products.Select(p => new ProductReadDto
//            {
//                ProductId = p.ProductId,
//                Name = p.Name,
//                Description = p.Description,
//                Price = p.Price,
//                Stock = p.Stock,
//                IsOutOfStock = p.Stock == 0,
//                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
//                CategoryId = p.CategoryId,
//                CategoryName = p.Category?.Name,
//                SellerName = p.Seller?.SellerName
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/product/price?min=100&max=500
//        [HttpGet("price")]
//        [AllowAnonymous]
//        public async Task<IActionResult> GetByPriceRange([FromQuery] decimal min, [FromQuery] decimal max)
//        {
//            var products = await _productRepository.GetByPriceRangeAsync(min, max);
//            var baseUrl = $"{Request.Scheme}://{Request.Host}";
//            var dtos = products.Select(p => new ProductReadDto
//            {
//                ProductId = p.ProductId,
//                Name = p.Name,
//                Description = p.Description,
//                Price = p.Price,
//                Stock = p.Stock,
//                IsOutOfStock = p.Stock == 0,
//                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
//                CategoryId = p.CategoryId,
//                CategoryName = p.Category?.Name,
//                SellerName = p.Seller?.SellerName
//            }).ToList();

//            return Ok(dtos);
//        }

//        [HttpPut("{id}")]
//        [Authorize(Roles = "Seller")]
//        public async Task<IActionResult> PutProduct(int id, [FromForm] ProductUpdateDto dto, IFormFile file)
//        {
//            if (file == null || file.Length == 0)
//                return BadRequest(new { message = "Image is required" });

//            var existing = await _productRepository.GetByIdAsync(id);
//            if (existing == null || !existing.IsActive)
//                return NotFound(new { message = "Product not found or inactive" });

//            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//            if (existing.SellerId != currentUserId)
//                return Forbid();

//            existing.Description = dto.Description;
//            existing.Price = dto.Price;
//            existing.Stock = dto.Stock;

//            // Upload image
//            var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
//            if (!Directory.Exists(folderPath)) Directory.CreateDirectory(folderPath);

//            var fileName = $"{Guid.NewGuid()}_{file.FileName}";
//            var filePath = Path.Combine(folderPath, fileName);
//            using (var stream = new FileStream(filePath, FileMode.Create))
//            {
//                await file.CopyToAsync(stream);
//            }

//            // Delete old image
//            if (!string.IsNullOrEmpty(existing.ImageUrl))
//            {
//                var oldPath = Path.Combine(folderPath, Path.GetFileName(existing.ImageUrl));
//                if (System.IO.File.Exists(oldPath)) System.IO.File.Delete(oldPath);
//            }

//            existing.ImageUrl = $"/images/{fileName}";
//            await _productRepository.UpdateAsync(existing);

//            return Ok(new { message = "Product updated successfully" });
//        }


//        [HttpPost]
//        [Authorize(Roles = "Seller")]
//        public async Task<ActionResult<ProductReadDto>> PostProduct([FromForm] ProductCreateDto dto, IFormFile file)
//        {
//            if (file == null || file.Length == 0)
//                return BadRequest(new { message = "Image is required" });

//            var sellerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//            if (string.IsNullOrEmpty(sellerId)) return Unauthorized();

//            var product = new Product
//            {
//                Name = dto.Name,
//                Description = dto.Description,
//                Price = dto.Price,
//                Stock = dto.Stock,
//                CategoryId = dto.CategoryId,
//                SellerId = sellerId,
//                IsActive = true
//            };

//            // Upload image (same as before)
//            var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
//            if (!Directory.Exists(folderPath)) Directory.CreateDirectory(folderPath);

//            var fileName = $"{Guid.NewGuid()}_{file.FileName}";
//            var filePath = Path.Combine(folderPath, fileName);
//            using (var stream = new FileStream(filePath, FileMode.Create))
//            {
//                await file.CopyToAsync(stream);
//            }
//            product.ImageUrl = $"/images/{fileName}";

//            await _productRepository.AddAsync(product);
//            var savedProduct = await _productRepository.GetByIdAsync(product.ProductId);

//            var baseUrl = $"{Request.Scheme}://{Request.Host}";
//            var readDto = new ProductReadDto
//            {
//                ProductId = savedProduct.ProductId,
//                Name = savedProduct.Name,
//                Description = savedProduct.Description,
//                Price = savedProduct.Price,
//                Stock = savedProduct.Stock,
//                IsOutOfStock = savedProduct.Stock == 0,
//                ImageUrl = string.IsNullOrEmpty(savedProduct.ImageUrl) ? null : $"{baseUrl}{savedProduct.ImageUrl}",
//                CategoryId = savedProduct.CategoryId,
//                CategoryName = savedProduct.Category?.Name,
//                SellerName = savedProduct.Seller?.SellerName
//            };

//            return CreatedAtAction(nameof(GetProduct), new { id = product.ProductId }, readDto);
//        }


//        //// POST: api/product/{id}/image-upload (Seller only)
//        //[Authorize(Roles = "Seller")]
//        //[HttpPost("{id}/image-upload")]
//        //public async Task<IActionResult> UploadImage(int id, IFormFile file)
//        //{
//        //    var existing = await _productRepository.GetByIdAsync(id);
//        //    if (existing == null) return NotFound();

//        //    var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//        //    if (existing.SellerId != currentUserId) return Forbid();

//        //    if (file == null || file.Length == 0)
//        //        return BadRequest(new { message = "No file uploaded" });

//        //    var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
//        //    if (!Directory.Exists(folderPath)) Directory.CreateDirectory(folderPath);

//        //    var fileName = $"{Guid.NewGuid()}_{file.FileName}";
//        //    var filePath = Path.Combine(folderPath, fileName);
//        //    using (var stream = new FileStream(filePath, FileMode.Create))
//        //    {
//        //        await file.CopyToAsync(stream);
//        //    }

//        //    existing.ImageUrl = $"/images/{fileName}";
//        //    await _productRepository.UpdateAsync(existing);

//        //    var baseUrl = $"{Request.Scheme}://{Request.Host}";
//        //    return Ok(new { message = "Image uploaded successfully", imageUrl = $"{baseUrl}{existing.ImageUrl}" });
//        //}

//        //// PUT: api/product/{id}/image-update (Seller only)
//        //[Authorize(Roles = "Seller")]
//        //[HttpPut("{id}/image-update")]
//        //public async Task<IActionResult> UpdateImage(int id, IFormFile file)
//        //{
//        //    var existing = await _productRepository.GetByIdAsync(id);
//        //    if (existing == null) return NotFound();

//        //    var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//        //    if (existing.SellerId != currentUserId) return Forbid();

//        //    if (file == null || file.Length == 0)
//        //        return BadRequest(new { message = "No file uploaded" });

//        //    var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
//        //    if (!Directory.Exists(folderPath)) Directory.CreateDirectory(folderPath);

//        //    var fileName = $"{Guid.NewGuid()}_{file.FileName}";
//        //    var filePath = Path.Combine(folderPath, fileName);
//        //    using (var stream = new FileStream(filePath, FileMode.Create))
//        //    {
//        //        await file.CopyToAsync(stream);
//        //    }

//        //    if (!string.IsNullOrEmpty(existing.ImageUrl))
//        //    {
//        //        var oldPath = Path.Combine(folderPath, Path.GetFileName(existing.ImageUrl));
//        //        if (System.IO.File.Exists(oldPath)) System.IO.File.Delete(oldPath);
//        //    }

//        //    existing.ImageUrl = $"/images/{fileName}";
//        //    await _productRepository.UpdateAsync(existing);

//        //    var baseUrl = $"{Request.Scheme}://{Request.Host}";
//        //    return Ok(new { message = "Image updated successfully", imageUrl = $"{baseUrl}{existing.ImageUrl}" });
//        //}

//        // DELETE: api/product/{id} (Seller or Admin - Soft delete)
//        [HttpDelete("{id}")]
//        [Authorize(Roles = "Seller,Admin")]
//        public async Task<IActionResult> DeleteProduct(int id)
//        {
//            var existing = await _productRepository.GetByIdAsync(id);
//            if (existing == null) return NotFound();

//            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//            var userIsAdmin = User.IsInRole("Admin");

//            if (!userIsAdmin && existing.SellerId != currentUserId)
//                return Forbid();

//            await _productRepository.SoftDeleteAsync(id);
//            return Ok(new { message = "Product soft deleted successfully" });
//        }
//    }
//}


using E_Commerce.DTOs;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace E_Commerce.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private readonly IProductRepository _productRepository;
        private readonly ILogger<ProductController> _logger;

        public ProductController(IProductRepository productRepository, ILogger<ProductController> logger)
        {
            _productRepository = productRepository;
            _logger = logger;
        }

        // GET: api/product (Customer - only active products)
        [HttpGet]
        [AllowAnonymous]
        public async Task<ActionResult<IEnumerable<ProductReadDto>>> GetProducts()
        {
            var products = await _productRepository.GetAllForCustomerAsync();
            var baseUrl = $"{Request.Scheme}://{Request.Host}";

            var dtos = products.Select(p => new ProductReadDto
            {
                ProductId = p.ProductId,
                Name = p.Name,
                Description = p.Description,
                Price = p.Price,
                Stock = p.Stock,
                IsOutOfStock = p.Stock == 0,
                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
                CategoryId = p.CategoryId,
                CategoryName = p.Category?.Name,
                SellerName = p.Seller?.SellerName,

                // ⭐ Added fields for reviews summary
                AverageRating = p.Reviews != null && p.Reviews.Any()
                    ? Math.Round(p.Reviews.Average(r => r.Rating), 1)
                    : 0,
                TotalReviews = p.Reviews?.Count ?? 0
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/product/category/name/{categoryName}
        [HttpGet("category/name/{categoryName}")]
        [AllowAnonymous]
        public async Task<IActionResult> GetByCategoryName(string categoryName)
        {
            var products = await _productRepository.GetByCategoryNameAsync(categoryName);
            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            var dtos = products.Select(p => new ProductReadDto
            {
                ProductId = p.ProductId,
                Name = p.Name,
                Description = p.Description,
                Price = p.Price,
                Stock = p.Stock,
                IsOutOfStock = p.Stock == 0,
                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
                CategoryId = p.CategoryId,
                CategoryName = p.Category?.Name,
                SellerName = p.Seller?.SellerName
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/product/seller (Seller only)
        [HttpGet("seller")]
        [Authorize(Roles = "Seller")]
        public async Task<IActionResult> GetSellerProducts()
        {
            var sellerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(sellerId)) return Unauthorized();

            var products = await _productRepository.GetAllForSellerAsync(sellerId, includeInactive: true);
            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            var dtos = products.Select(p => new ProductReadDto
            {
                ProductId = p.ProductId,
                Name = p.Name,
                Description = p.Description,
                Price = p.Price,
                Stock = p.Stock,
                IsOutOfStock = p.Stock == 0,
                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
                CategoryId = p.CategoryId,
                CategoryName = p.Category?.Name,
                SellerName = p.Seller?.SellerName
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/product/{id}
        [HttpGet("{id}")]
        [AllowAnonymous]
        public async Task<ActionResult<ProductReadDto>> GetProduct(int id)
        {
            var p = await _productRepository.GetByIdAsync(id);
            if (p == null || !p.IsActive)
                return NotFound(new { message = "Product not found or inactive" });

            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            var dto = new ProductReadDto
            {
                ProductId = p.ProductId,
                Name = p.Name,
                Description = p.Description,
                Price = p.Price,
                Stock = p.Stock,
                IsOutOfStock = p.Stock == 0,
                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
                CategoryId = p.CategoryId,
                CategoryName = p.Category?.Name,
                SellerName = p.Seller?.SellerName
            };

            return Ok(dto);
        }

        // GET: api/product/name/{name}
        [HttpGet("name/{name}")]
        [AllowAnonymous]
        public async Task<IActionResult> GetByName(string name)
        {
            var products = await _productRepository.GetByNameAsync(name);
            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            var dtos = products.Select(p => new ProductReadDto
            {
                ProductId = p.ProductId,
                Name = p.Name,
                Description = p.Description,
                Price = p.Price,
                Stock = p.Stock,
                IsOutOfStock = p.Stock == 0,
                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
                CategoryId = p.CategoryId,
                CategoryName = p.Category?.Name,
                SellerName = p.Seller?.SellerName
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/product/category/{categoryId}
        [HttpGet("category/{categoryId}")]
        [AllowAnonymous]
        public async Task<IActionResult> GetByCategory(int categoryId)
        {
            var products = await _productRepository.GetByCategoryAsync(categoryId);
            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            var dtos = products.Select(p => new ProductReadDto
            {
                ProductId = p.ProductId,
                Name = p.Name,
                Description = p.Description,
                Price = p.Price,
                Stock = p.Stock,
                IsOutOfStock = p.Stock == 0,
                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
                CategoryId = p.CategoryId,
                CategoryName = p.Category?.Name,
                SellerName = p.Seller?.SellerName
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/product/price?min=100&max=500
        [HttpGet("price")]
        [AllowAnonymous]
        public async Task<IActionResult> GetByPriceRange([FromQuery] decimal min, [FromQuery] decimal max)
        {
            var products = await _productRepository.GetByPriceRangeAsync(min, max);
            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            var dtos = products.Select(p => new ProductReadDto
            {
                ProductId = p.ProductId,
                Name = p.Name,
                Description = p.Description,
                Price = p.Price,
                Stock = p.Stock,
                IsOutOfStock = p.Stock == 0,
                ImageUrl = string.IsNullOrEmpty(p.ImageUrl) ? null : $"{baseUrl}{p.ImageUrl}",
                CategoryId = p.CategoryId,
                CategoryName = p.Category?.Name,
                SellerName = p.Seller?.SellerName
            }).ToList();

            return Ok(dtos);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Seller")]
        public async Task<IActionResult> PutProduct(int id, [FromForm] ProductUpdateDto dto, IFormFile? file)
        {
            var existing = await _productRepository.GetByIdAsync(id);
            if (existing == null || !existing.IsActive)
                return NotFound(new { message = "Product not found or inactive" });

            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (existing.SellerId != currentUserId)
                return Forbid();

            // ✅ Update normal fields
            existing.Description = dto.Description;
            existing.Price = dto.Price;
            existing.Stock = dto.Stock;

            // ✅ Update image only if a new one is provided
            if (file != null && file.Length > 0)
            {
                var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
                if (!Directory.Exists(folderPath)) Directory.CreateDirectory(folderPath);

                var fileName = $"{Guid.NewGuid()}_{file.FileName}";
                var filePath = Path.Combine(folderPath, fileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                // Delete old image if exists
                if (!string.IsNullOrEmpty(existing.ImageUrl))
                {
                    var oldPath = Path.Combine(folderPath, Path.GetFileName(existing.ImageUrl));
                    if (System.IO.File.Exists(oldPath)) System.IO.File.Delete(oldPath);
                }

                existing.ImageUrl = $"/images/{fileName}";
            }

            await _productRepository.UpdateAsync(existing);

            return Ok(new { message = "Product updated successfully" });
        }

        // POST: api/product (Seller only) - Create product + image in one go
        [HttpPost]
        [Authorize(Roles = "Seller")]
        public async Task<ActionResult<ProductReadDto>> PostProduct([FromForm] ProductCreateDto dto, IFormFile file)
        {
            var sellerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(sellerId)) return Unauthorized();

            if (file == null || file.Length == 0)
                return BadRequest(new { message = "Image is required" });

            var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
            if (!Directory.Exists(folderPath)) Directory.CreateDirectory(folderPath);

            var fileName = $"{Guid.NewGuid()}_{file.FileName}";
            var filePath = Path.Combine(folderPath, fileName);
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            var product = new Product
            {
                Name = dto.Name,
                Description = dto.Description,
                Price = dto.Price,
                Stock = dto.Stock,
                CategoryId = dto.CategoryId,
                SellerId = sellerId,
                IsActive = true,
                ImageUrl = $"/images/{fileName}"
            };

            await _productRepository.AddAsync(product);

            var savedProduct = await _productRepository.GetByIdAsync(product.ProductId);
            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            var readDto = new ProductReadDto
            {
                ProductId = savedProduct.ProductId,
                Name = savedProduct.Name,
                Description = savedProduct.Description,
                Price = savedProduct.Price,
                Stock = savedProduct.Stock,
                IsOutOfStock = savedProduct.Stock == 0,
                ImageUrl = $"{baseUrl}{savedProduct.ImageUrl}",
                CategoryId = savedProduct.CategoryId,
                CategoryName = savedProduct.Category?.Name,
                SellerName = savedProduct.Seller?.SellerName
            };

            return CreatedAtAction(nameof(GetProduct), new { id = product.ProductId }, readDto);
        }

        // DELETE: api/product/{id} (Seller or Admin - Soft delete)
        [HttpDelete("{id}")]
        [Authorize(Roles = "Seller,Admin")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            var existing = await _productRepository.GetByIdAsync(id);
            if (existing == null) return NotFound();

            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var userIsAdmin = User.IsInRole("Admin");

            if (!userIsAdmin && existing.SellerId != currentUserId)
                return Forbid();

            await _productRepository.SoftDeleteAsync(id);

            return Ok(new { message = "Product soft deleted successfully" });
        }
        [HttpPut("restore/{id}")]
        [Authorize(Roles = "Seller")]
        public async Task<IActionResult> RestoreProduct(int id)
        {
            var existing = await _productRepository.GetByIdAsync(id);
            if (existing == null)
                return NotFound(new { message = "Product not found" });

            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            // ✅ Safely check seller ownership
            if (!string.Equals(existing.SellerId, currentUserId, StringComparison.OrdinalIgnoreCase))
                return Forbid();

            if (existing.IsActive)
                return BadRequest(new { message = "Product is already active" });

            existing.IsActive = true;
            await _productRepository.UpdateAsync(existing);

            return Ok(new { message = "Product restored successfully" });
        }


    }
}
