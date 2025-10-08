using E_Commerce.DTOs;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using System.Security.Claims;

namespace E_Commerce.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Customer")] //  Only customers can access cart
    public class CartController : ControllerBase
    {
        private readonly ICartRepository _cartRepository;
        private readonly IProductRepository _productRepository;
        private readonly ILogger<CartController> _logger;

        public CartController(ICartRepository cartRepository, IProductRepository productRepository, ILogger<CartController> logger)
        {
            _cartRepository = cartRepository;
            _productRepository = productRepository;
            _logger = logger;
        }

        //  GET: api/cart
        [HttpGet]
        public async Task<IActionResult> GetCart()
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                _logger.LogInformation("Fetching cart for user {UserId}", userId);

                var cart = await _cartRepository.GetCartByUserIdAsync(userId);

                if (cart == null || cart.CartItems == null || !cart.CartItems.Any())
                {
                    _logger.LogWarning("Cart for user {UserId} is empty", userId);
                    return Ok(new List<CartDto>());
                }

                var baseUrl = $"{Request.Scheme}://{Request.Host}";
                var dtos = cart.CartItems.Select(ci => new CartDto
                {
                    CartItemId = ci.CartItemId,
                    ProductId = ci.ProductId,
                    Quantity = ci.Quantity,
                    ProductName = ci.Product?.Name,
                    Price = ci.Product?.Price,
                    ImageUrl = string.IsNullOrEmpty(ci.Product?.ImageUrl)
                        ? null
                        : $"{baseUrl}{ci.Product.ImageUrl}"
                }).ToList();

                _logger.LogInformation("Fetched {Count} items in cart for user {UserId}", dtos.Count, userId);
                return Ok(dtos);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching cart");
                return StatusCode(500, new { message = "Error fetching cart", detail = ex.Message });
            }
        }


        //  POST: api/cart/add
        [HttpPost("add")]
        public async Task<IActionResult> AddToCart([FromBody] CartDto dto)
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                _logger.LogInformation("User {UserId} attempting to add Product {ProductId} (Qty: {Qty}) to cart", userId, dto.ProductId, dto.Quantity);

                if (!ModelState.IsValid) return BadRequest(ModelState);

                // Check product exists
                var product = await _productRepository.GetByIdAsync(dto.ProductId);
                if (product == null)
                {
                    _logger.LogWarning("Product {ProductId} not found", dto.ProductId);
                    return NotFound(new { message = "Product not found" });
                }

                //  Stock validation
                if (dto.Quantity > product.Stock)
                {
                    _logger.LogWarning("Stock insufficient for Product {ProductId}. Available: {Stock}, Requested: {Qty}", dto.ProductId, product.Stock, dto.Quantity);
                    return BadRequest(new { message = $"Only {product.Stock} items available in stock." });
                }

                await _cartRepository.AddToCartAsync(userId, dto.ProductId, dto.Quantity);

                _logger.LogInformation("Product {ProductId} added to cart for user {UserId}", dto.ProductId, userId);
                return Ok(new { message = "Product added to cart successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error adding product {ProductId} to cart", dto.ProductId);
                return StatusCode(500, new { message = "Error adding to cart", detail = ex.Message });
            }
        }

        //  PUT: api/cart/update/{cartItemId}
        [HttpPut("update/{cartItemId}")]
        public async Task<IActionResult> UpdateCartItem(int cartItemId, [FromBody] CartDto dto)
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                _logger.LogInformation("User {UserId} attempting to update CartItem {CartItemId} to Qty {Qty}", userId, cartItemId, dto.Quantity);

                if (dto.Quantity <= 0)
                    return BadRequest(new { message = "Quantity must be greater than 0" });

                //  Validate product stock before updating
                var product = await _productRepository.GetByIdAsync(dto.ProductId);
                if (product == null)
                {
                    _logger.LogWarning("Product {ProductId} not found for update", dto.ProductId);
                    return NotFound(new { message = "Product not found" });
                }

                if (dto.Quantity > product.Stock)
                {
                    _logger.LogWarning("Insufficient stock for Product {ProductId}. Available {Stock}, Requested {Qty}", dto.ProductId, product.Stock, dto.Quantity);
                    return BadRequest(new { message = $"Only {product.Stock} items available in stock." });
                }

                var updated = await _cartRepository.UpdateCartItemAsync(userId, cartItemId, dto.Quantity);
                if (!updated)
                {
                    _logger.LogWarning("CartItem {CartItemId} not found for user {UserId}", cartItemId, userId);
                    return NotFound(new { message = "Cart item not found" });
                }

                _logger.LogInformation("CartItem {CartItemId} updated successfully for user {UserId}", cartItemId, userId);
                return Ok(new { message = "Cart item updated successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating cart item {CartItemId}", cartItemId);
                return StatusCode(500, new { message = "Error updating cart item", detail = ex.Message });
            }
        }

        //  DELETE: api/cart/remove/{cartItemId}
        [HttpDelete("remove/{cartItemId}")]
        public async Task<IActionResult> RemoveItem(int cartItemId)
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                _logger.LogInformation("User {UserId} attempting to remove CartItem {CartItemId}", userId, cartItemId);

                var removed = await _cartRepository.RemoveItemAsync(userId, cartItemId);
                if (!removed)
                {
                    _logger.LogWarning("CartItem {CartItemId} not found for user {UserId}", cartItemId, userId);
                    return NotFound(new { message = "Cart item not found" });
                }

                _logger.LogInformation("CartItem {CartItemId} removed successfully for user {UserId}", cartItemId, userId);
                return Ok(new { message = "Cart item removed successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error removing cart item {CartItemId}", cartItemId);
                return StatusCode(500, new { message = "Error removing item", detail = ex.Message });
            }
        }

        //  DELETE: api/cart/clear
        [HttpDelete("clear")]
        public async Task<IActionResult> ClearCart()
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                _logger.LogInformation("User {UserId} attempting to clear cart", userId);

                await _cartRepository.ClearCartAsync(userId);

                _logger.LogInformation("Cart cleared successfully for user {UserId}", userId);
                return Ok(new { message = "Cart cleared successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error clearing cart for user {UserId}", User.FindFirstValue(ClaimTypes.NameIdentifier));
                return StatusCode(500, new { message = "Error clearing cart", detail = ex.Message });
            }
        }
    }
}
