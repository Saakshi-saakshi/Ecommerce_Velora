//using E_Commerce.DTOs;
//using E_Commerce.Models;
//using E_Commerce.Repositories;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;
//using System.Security.Claims;

//namespace E_Commerce.Controllers
//{
//    [Route("api/[controller]")]
//    [ApiController]
//    public class OrderController : ControllerBase
//    {
//        private readonly IOrderRepository _orderRepository;
//        private readonly ILogger<OrderController> _logger;

//        public OrderController(IOrderRepository orderRepository, ILogger<OrderController> logger)
//        {
//            _orderRepository = orderRepository;
//            _logger = logger;
//        }

//        // POST: api/order/place (Customer places order)
//        [Authorize(Roles = "Customer")]
//        [HttpPost("place")]
//        public async Task<IActionResult> PlaceOrder([FromBody] PlaceOrderDto dto)
//        {
//            try
//            {
//                var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//                var fullName = User.Claims.FirstOrDefault(c => c.Type == "FullName")?.Value;

//                var order = await _orderRepository.PlaceOrderAsync(customerId);

//                var orderDto = new OrderDto
//                {
//                    OrderId = order.OrderId,
//                    OrderDate = order.OrderDate,
//                    TotalAmount = order.TotalAmount,
//                    Status = order.Status,
//                    CustomerName = fullName,
//                    Items = order.OrderItems.Select(oi => new OrderItemDto
//                    {
//                        ProductId = oi.ProductId,
//                        ProductName = oi.Product.Name,
//                        Quantity = oi.Quantity,
//                        Price = oi.Price
//                    }).ToList()
//                };

//                _logger.LogInformation("Order {OrderId} placed by {Customer}", order.OrderId, fullName);

//                return Ok(new
//                {
//                    message = "Order placed successfully",
//                    shippingAddress = dto.ShippingAddress,
//                    paymentMethod = dto.PaymentMethod,
//                    order = orderDto
//                });
//            }
//            catch (Exception ex)
//            {
//                _logger.LogError(ex, "Error placing order for customer {CustomerId}", User.FindFirstValue(ClaimTypes.NameIdentifier));
//                return StatusCode(500, new { message = "Error placing order", detail = ex.Message });
//            }
//        }

//        // GET: api/order/my (Customer’s own orders)
//        [Authorize(Roles = "Customer")]
//        [HttpGet("my")]
//        public async Task<IActionResult> GetMyOrdersAsCustomer()
//        {
//            var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//            var fullName = User.Claims.FirstOrDefault(c => c.Type == "FullName")?.Value;

//            var orders = await _orderRepository.GetOrdersByCustomerAsync(customerId);

//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                CustomerName = fullName,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.Product.Name,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/order/my-seller (Seller’s own orders)
//        [Authorize(Roles = "Seller")]
//        [HttpGet("my-seller")]
//        public async Task<IActionResult> GetMyOrdersAsSeller()
//        {
//            var sellerId = User.FindFirstValue(ClaimTypes.NameIdentifier);

//            var orders = await _orderRepository.GetOrdersBySellerAsync(sellerId);

//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.Product.Name,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/order/customer/{customerId} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("customer/{customerId}")]
//        public async Task<IActionResult> GetOrdersByCustomerId(string customerId)
//        {
//            var orders = await _orderRepository.GetOrdersByCustomerAsync(customerId);
//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.Product.Name,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();
//            return Ok(dtos);
//        }

//        // GET: api/order/product/{productId} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("product/{productId}")]
//        public async Task<IActionResult> GetOrdersByProductId(int productId)
//        {
//            var orders = await _orderRepository.GetOrdersByProductAsync(productId);
//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.Product.Name,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();
//            return Ok(dtos);
//        }

//        // GET: api/order/seller/{sellerId} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("seller/{sellerId}")]
//        public async Task<IActionResult> GetOrdersBySellerId(string sellerId)
//        {
//            var orders = await _orderRepository.GetOrdersBySellerAsync(sellerId);
//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.Product.Name,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();
//            return Ok(dtos);
//        }
//    }
//}

//using E_Commerce.DTOs;
//using E_Commerce.Models;
//using E_Commerce.Repositories;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;
//using System.Security.Claims;

//namespace E_Commerce.Controllers
//{
//    [Route("api/[controller]")]
//    [ApiController]
//    public class OrderController : ControllerBase
//    {
//        private readonly IOrderRepository _orderRepository;
//        private readonly ILogger<OrderController> _logger;

//        public OrderController(IOrderRepository orderRepository, ILogger<OrderController> logger)
//        {
//            _orderRepository = orderRepository;
//            _logger = logger;
//        }

//        // POST: api/order/place (Customer places order)
//        [Authorize(Roles = "Customer")]
//        [HttpPost("place")]
//        public async Task<IActionResult> PlaceOrder([FromBody] PlaceOrderDto dto)
//        {
//            try
//            {
//                var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//                var fullName = User.Claims.FirstOrDefault(c => c.Type == "FullName")?.Value;

//                // Place order with snapshot ProductName + Price
//                var order = await _orderRepository.PlaceOrderAsync(customerId);

//                var orderDto = new OrderDto
//                {
//                    OrderId = order.OrderId,
//                    OrderDate = order.OrderDate,
//                    TotalAmount = order.TotalAmount,
//                    Status = order.Status,
//                    CustomerName = fullName,
//                    Items = order.OrderItems.Select(oi => new OrderItemDto
//                    {
//                        ProductId = oi.ProductId,
//                        ProductName = oi.ProductName, // 👈 use snapshot
//                        Quantity = oi.Quantity,
//                        Price = oi.Price
//                    }).ToList()
//                };

//                _logger.LogInformation("Order {OrderId} placed by {Customer}", order.OrderId, fullName);

//                return Ok(new
//                {
//                    message = "Order placed successfully",
//                    shippingAddress = dto.ShippingAddress,
//                    paymentMethod = dto.PaymentMethod,
//                    order = orderDto
//                });
//            }
//            catch (Exception ex)
//            {
//                _logger.LogError(ex, "Error placing order for customer {CustomerId}", User.FindFirstValue(ClaimTypes.NameIdentifier));
//                return StatusCode(500, new { message = "Error placing order", detail = ex.Message });
//            }
//        }

//        // GET: api/order/my (Customer’s own orders)
//        [Authorize(Roles = "Customer")]
//        [HttpGet("my")]
//        public async Task<IActionResult> GetMyOrdersAsCustomer()
//        {
//            var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//            var fullName = User.Claims.FirstOrDefault(c => c.Type == "FullName")?.Value;

//            var orders = await _orderRepository.GetOrdersByCustomerAsync(customerId);

//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                CustomerName = fullName,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName, // 👈 snapshot
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/order/my-seller (Seller’s own orders)
//        [Authorize(Roles = "Seller")]
//        [HttpGet("my-seller")]
//        public async Task<IActionResult> GetMyOrdersAsSeller()
//        {
//            var sellerId = User.FindFirstValue(ClaimTypes.NameIdentifier);

//            var orders = await _orderRepository.GetOrdersBySellerAsync(sellerId);

//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName, // 👈 snapshot
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/order/customer/{customerId} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("customer/{customerId}")]
//        public async Task<IActionResult> GetOrdersByCustomerId(string customerId)
//        {
//            var orders = await _orderRepository.GetOrdersByCustomerAsync(customerId);
//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName, // 👈 snapshot
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();
//            return Ok(dtos);
//        }

//        // GET: api/order/product/{productId} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("product/{productId}")]
//        public async Task<IActionResult> GetOrdersByProductId(int productId)
//        {
//            var orders = await _orderRepository.GetOrdersByProductAsync(productId);
//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName, // 👈 snapshot
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();
//            return Ok(dtos);
//        }

//        // GET: api/order/seller/{sellerId} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("seller/{sellerId}")]
//        public async Task<IActionResult> GetOrdersBySellerId(string sellerId)
//        {
//            var orders = await _orderRepository.GetOrdersBySellerAsync(sellerId);
//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName, // 👈 snapshot
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();
//            return Ok(dtos);
//        }
//    }
//}

//using E_Commerce.DTOs;
//using E_Commerce.Models;
//using E_Commerce.Repositories;
//using E_Commerce.Repositories.Interfaces;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;
//using System.Security.Claims;

//namespace E_Commerce.Controllers
//{
//    [Route("api/[controller]")]
//    [ApiController]
//    public class OrderController : ControllerBase
//    {
//        private readonly IOrderRepository _orderRepository;
//        private readonly ILogger<OrderController> _logger;

//        public OrderController(IOrderRepository orderRepository, ILogger<OrderController> logger)
//        {
//            _orderRepository = orderRepository;
//            _logger = logger;
//        }


//        // POST: api/order/place (Customer places order)
//        [Authorize(Roles = "Customer")]
//        [HttpPost("place")]
//        public async Task<IActionResult> PlaceOrder([FromBody] PlaceOrderDto dto)
//        {
//            try
//            {
//                var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//                var fullName = User.Claims.FirstOrDefault(c => c.Type == "FullName")?.Value;

//                var order = await _orderRepository.PlaceOrderAsync(customerId);

//                var baseUrl = $"{Request.Scheme}://{Request.Host}";

//                var orderDto = new OrderDto
//                {
//                    OrderId = order.OrderId,
//                    OrderDate = order.OrderDate,
//                    TotalAmount = order.TotalAmount,
//                    Status = order.Status,
//                    CustomerName = fullName,
//                    Items = order.OrderItems.Select(oi => new OrderItemDto
//                    {
//                        ProductId = oi.ProductId,
//                        ProductName = oi.ProductName,
//                        Quantity = oi.Quantity,
//                        Price = oi.Price,
//                        ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
//                            ? $"{baseUrl}{oi.Product.ImageUrl}"
//                            : null
//                    }).ToList()
//                };

//                _logger.LogInformation("Order {OrderId} placed by {Customer}", order.OrderId, fullName);

//                return Ok(new
//                {
//                    message = "Order placed successfully",
//                    shippingAddress = dto.ShippingAddress,
//                    paymentMethod = dto.PaymentMethod,
//                    order = orderDto
//                });
//            }
//            catch (Exception ex)
//            {
//                _logger.LogError(ex, "Error placing order for customer {CustomerId}", User.FindFirstValue(ClaimTypes.NameIdentifier));
//                return StatusCode(500, new { message = "Error placing order", detail = ex.Message });
//            }
//        }

//        // GET: api/order/my (Customer’s own orders)
//        [Authorize(Roles = "Customer")]
//        [HttpGet("my")]
//        public async Task<IActionResult> GetMyOrdersAsCustomer()
//        {
//            var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//            var fullName = User.Claims.FirstOrDefault(c => c.Type == "FullName")?.Value;

//            var orders = await _orderRepository.GetOrdersByCustomerAsync(customerId);
//            var baseUrl = $"{Request.Scheme}://{Request.Host}";

//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                CustomerName = o.User?.FullName,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price,
//                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
//                        ? $"{baseUrl}{oi.Product.ImageUrl}"
//                        : null,
//                    // ✅ Added seller name mapping
//                    SellerName = oi.Product != null && oi.Product.Seller != null
//        ? oi.Product.Seller.FullName
//        : null
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
//        }





//        // GET: api/order/my-seller (Seller’s own orders)
//        [Authorize(Roles = "Seller")]
//        [HttpGet("my-seller")]
//        public async Task<IActionResult> GetMyOrdersAsSeller()
//        {
//            var sellerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//            var orders = await _orderRepository.GetOrdersBySellerAsync(sellerId);
//            var baseUrl = $"{Request.Scheme}://{Request.Host}";

//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                CustomerName = o.User?.FullName,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price,
//                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
//                        ? $"{baseUrl}{oi.Product.ImageUrl}"
//                        : null
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/order (Admin - get all orders)
//        [Authorize(Roles = "Admin")]
//        [HttpGet]
//        public async Task<IActionResult> GetAllOrders()
//        {
//            var orders = await _orderRepository.GetAllOrdersAsync();
//            var baseUrl = $"{Request.Scheme}://{Request.Host}";

//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                CustomerName = o.User?.FullName,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price,
//                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
//                        ? $"{baseUrl}{oi.Product.ImageUrl}"
//                        : null,
//                    // ✅ Added seller name mapping
//                    SellerName = oi.Product != null && oi.Product.Seller != null
//        ? oi.Product.Seller.FullName
//        : null
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
//        }


//        // GET: api/order/customer/{customerId} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("customer/{customerId}")]
//        public async Task<IActionResult> GetOrdersByCustomerId(string customerId)
//        {
//            var orders = await _orderRepository.GetOrdersByCustomerAsync(customerId);
//            var baseUrl = $"{Request.Scheme}://{Request.Host}";

//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                CustomerName = o.User?.FullName,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price,
//                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
//                        ? $"{baseUrl}{oi.Product.ImageUrl}"
//                        : null,
//                    // ✅ Added seller name mapping
//                    SellerName = oi.Product != null && oi.Product.Seller != null
//        ? oi.Product.Seller.FullName
//        : null
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
//        }
//        // ✅ GET: api/order/by-customer-name/{name} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("by-customer-name/{name}")]
//        public async Task<IActionResult> GetOrdersByCustomerName(string name)
//        {
//            var orders = await _orderRepository.GetAllOrdersAsync();
//            var filtered = orders
//                .Where(o => o.User.FullName.ToLower().Contains(name.ToLower()))
//                .ToList();

//            var dtos = filtered.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                CustomerName = o.User?.FullName,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
//        }

//        // ✅ GET: api/order/by-seller-name/{name} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("by-seller-name/{name}")]
//        public async Task<IActionResult> GetOrdersBySellerName(string name)
//        {
//            var orders = await _orderRepository.GetAllOrdersAsync();

//            var filtered = orders
//                .Where(o => o.OrderItems.Any(oi =>
//                    oi.Product.Seller.FullName.ToLower().Contains(name.ToLower())))
//                .ToList();

//            var dtos = filtered.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                CustomerName = o.User?.FullName,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
//        }


//        // GET: api/order/product/{productId} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("product/{productId}")]
//        public async Task<IActionResult> GetOrdersByProductId(int productId)
//        {
//            var orders = await _orderRepository.GetOrdersByProductAsync(productId);
//            var baseUrl = $"{Request.Scheme}://{Request.Host}";

//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                CustomerName = o.User?.FullName,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price,
//                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
//                        ? $"{baseUrl}{oi.Product.ImageUrl}"
//                        : null
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/order/seller/{sellerId} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("seller/{sellerId}")]
//        public async Task<IActionResult> GetOrdersBySellerId(string sellerId)
//        {
//            var orders = await _orderRepository.GetOrdersBySellerAsync(sellerId);
//            var baseUrl = $"{Request.Scheme}://{Request.Host}";

//            var dtos = orders.Select(o => new OrderDto
//            {
//                OrderId = o.OrderId,
//                OrderDate = o.OrderDate,
//                TotalAmount = o.TotalAmount,
//                Status = o.Status,
//                CustomerName = o.User?.FullName,
//                Items = o.OrderItems.Select(oi => new OrderItemDto
//                {
//                    ProductId = oi.ProductId,
//                    ProductName = oi.ProductName,
//                    Quantity = oi.Quantity,
//                    Price = oi.Price,
//                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
//                        ? $"{baseUrl}{oi.Product.ImageUrl}"
//                        : null
//                }).ToList()
//            }).ToList();

//            return Ok(dtos);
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
    public class OrderController : ControllerBase
    {
        private readonly IOrderRepository _orderRepository;
        private readonly ILogger<OrderController> _logger;

        public OrderController(IOrderRepository orderRepository, ILogger<OrderController> logger)
        {
            _orderRepository = orderRepository;
            _logger = logger;
        }

        // POST: api/order/place (Customer places order)
        [Authorize(Roles = "Customer")]
        [HttpPost("place")]
        public async Task<IActionResult> PlaceOrder([FromBody] PlaceOrderDto dto)
        {
            try
            {
                var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                var fullName = User.Claims.FirstOrDefault(c => c.Type == "FullName")?.Value;
                var order = await _orderRepository.PlaceOrderAsync(customerId);
                var baseUrl = $"{Request.Scheme}://{Request.Host}";

                var orderDto = new OrderDto
                {
                    OrderId = order.OrderId,
                    OrderDate = order.OrderDate,
                    TotalAmount = order.TotalAmount,
                    Status = order.Status,
                    CustomerName = fullName,
                    Items = order.OrderItems.Select(oi => new OrderItemDto
                    {
                        ProductId = oi.ProductId,
                        ProductName = oi.ProductName,
                        Quantity = oi.Quantity,
                        Price = oi.Price,
                        ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
                            ? $"{baseUrl}{oi.Product.ImageUrl}"
                            : null,
                        SellerName = oi.Product?.Seller?.FullName
                    }).ToList()
                };

                _logger.LogInformation("Order {OrderId} placed by {Customer}", order.OrderId, fullName);

                return Ok(new
                {
                    message = "Order placed successfully",
                    shippingAddress = dto.ShippingAddress,
                    paymentMethod = dto.PaymentMethod,
                    order = orderDto
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error placing order for customer {CustomerId}", User.FindFirstValue(ClaimTypes.NameIdentifier));
                return StatusCode(500, new { message = "Error placing order", detail = ex.Message });
            }
        }

        // GET: api/order/my (Customer’s own orders)
        [Authorize(Roles = "Customer")]
        [HttpGet("my")]
        public async Task<IActionResult> GetMyOrdersAsCustomer()
        {
            var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var orders = await _orderRepository.GetOrdersByCustomerAsync(customerId);
            var baseUrl = $"{Request.Scheme}://{Request.Host}";

            var dtos = orders.Select(o => new OrderDto
            {
                OrderId = o.OrderId,
                OrderDate = o.OrderDate,
                TotalAmount = o.TotalAmount,
                Status = o.Status,
                CustomerName = o.User?.FullName,
                Items = o.OrderItems.Select(oi => new OrderItemDto
                {
                    ProductId = oi.ProductId,
                    ProductName = oi.ProductName,
                    Quantity = oi.Quantity,
                    Price = oi.Price,
                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
                        ? $"{baseUrl}{oi.Product.ImageUrl}"
                        : null,
                    SellerName = oi.Product?.Seller?.FullName
                }).ToList()
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/order/my-seller (Seller’s own orders)
        [Authorize(Roles = "Seller")]
        [HttpGet("my-seller")]
        public async Task<IActionResult> GetMyOrdersAsSeller()
        {
            var sellerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var orders = await _orderRepository.GetOrdersBySellerAsync(sellerId);
            var baseUrl = $"{Request.Scheme}://{Request.Host}";

            var dtos = orders.Select(o => new OrderDto
            {
                OrderId = o.OrderId,
                OrderDate = o.OrderDate,
                TotalAmount = o.TotalAmount,
                Status = o.Status,
                CustomerName = o.User?.FullName,
                Items = o.OrderItems.Select(oi => new OrderItemDto
                {
                    ProductId = oi.ProductId,
                    ProductName = oi.ProductName,
                    Quantity = oi.Quantity,
                    Price = oi.Price,
                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
                        ? $"{baseUrl}{oi.Product.ImageUrl}"
                        : null,
                    SellerName = oi.Product?.Seller?.FullName
                }).ToList()
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/order (Admin - get all orders)
        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<IActionResult> GetAllOrders()
        {
            var orders = await _orderRepository.GetAllOrdersAsync();
            var baseUrl = $"{Request.Scheme}://{Request.Host}";

            var dtos = orders.Select(o => new OrderDto
            {
                OrderId = o.OrderId,
                OrderDate = o.OrderDate,
                TotalAmount = o.TotalAmount,
                Status = o.Status,
                CustomerName = o.User?.FullName,
                Items = o.OrderItems.Select(oi => new OrderItemDto
                {
                    ProductId = oi.ProductId,
                    ProductName = oi.ProductName,
                    Quantity = oi.Quantity,
                    Price = oi.Price,
                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
                        ? $"{baseUrl}{oi.Product.ImageUrl}"
                        : null,
                    SellerName = oi.Product?.Seller?.FullName
                }).ToList()
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/order/customer/{customerId} (Admin only)
        [Authorize(Roles = "Admin")]
        [HttpGet("customer/{customerId}")]
        public async Task<IActionResult> GetOrdersByCustomerId(string customerId)
        {
            var orders = await _orderRepository.GetOrdersByCustomerAsync(customerId);
            var baseUrl = $"{Request.Scheme}://{Request.Host}";

            var dtos = orders.Select(o => new OrderDto
            {
                OrderId = o.OrderId,
                OrderDate = o.OrderDate,
                TotalAmount = o.TotalAmount,
                Status = o.Status,
                CustomerName = o.User?.FullName,
                Items = o.OrderItems.Select(oi => new OrderItemDto
                {
                    ProductId = oi.ProductId,
                    ProductName = oi.ProductName,
                    Quantity = oi.Quantity,
                    Price = oi.Price,
                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
                        ? $"{baseUrl}{oi.Product.ImageUrl}"
                        : null,
                    SellerName = oi.Product?.Seller?.FullName
                }).ToList()
            }).ToList();

            return Ok(dtos);
        }

        // ✅ GET: api/order/by-customer-name/{name} (Admin only)
        [Authorize(Roles = "Admin")]
        [HttpGet("by-customer-name/{name}")]
        public async Task<IActionResult> GetOrdersByCustomerName(string name)
        {
            var orders = await _orderRepository.GetAllOrdersAsync();

            var filtered = orders
                .Where(o => o.User != null &&
                            !string.IsNullOrEmpty(o.User.FullName) &&
                            o.User.FullName.Contains(name, StringComparison.OrdinalIgnoreCase))
                .ToList();

            var dtos = filtered.Select(o => new OrderDto
            {
                OrderId = o.OrderId,
                OrderDate = o.OrderDate,
                TotalAmount = o.TotalAmount,
                Status = o.Status,
                CustomerName = o.User?.FullName,
                Items = o.OrderItems.Select(oi => new OrderItemDto
                {
                    ProductId = oi.ProductId,
                    ProductName = oi.ProductName,
                    Quantity = oi.Quantity,
                    Price = oi.Price,
                    SellerName = oi.Product?.Seller?.FullName
                }).ToList()
            }).ToList();

            return Ok(dtos);
        }

        // ✅ GET: api/order/by-seller-name/{name} (Admin only)
        [Authorize(Roles = "Admin")]
        [HttpGet("by-seller-name/{name}")]
        public async Task<IActionResult> GetOrdersBySellerName(string name)
        {
            var orders = await _orderRepository.GetAllOrdersAsync();

            var filtered = orders
                .Where(o => o.OrderItems.Any(oi =>
                    oi.Product != null &&
                    oi.Product.Seller != null &&
                    !string.IsNullOrEmpty(oi.Product.Seller.FullName) &&
                    oi.Product.Seller.FullName.Contains(name, StringComparison.OrdinalIgnoreCase)))
                .ToList();

            var dtos = filtered.Select(o => new OrderDto
            {
                OrderId = o.OrderId,
                OrderDate = o.OrderDate,
                TotalAmount = o.TotalAmount,
                Status = o.Status,
                CustomerName = o.User?.FullName,
                Items = o.OrderItems.Select(oi => new OrderItemDto
                {
                    ProductId = oi.ProductId,
                    ProductName = oi.ProductName,
                    Quantity = oi.Quantity,
                    Price = oi.Price,
                    SellerName = oi.Product?.Seller?.FullName
                }).ToList()
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/order/product/{productId} (Admin only)
        [Authorize(Roles = "Admin")]
        [HttpGet("product/{productId}")]
        public async Task<IActionResult> GetOrdersByProductId(int productId)
        {
            var orders = await _orderRepository.GetOrdersByProductAsync(productId);
            var baseUrl = $"{Request.Scheme}://{Request.Host}";

            var dtos = orders.Select(o => new OrderDto
            {
                OrderId = o.OrderId,
                OrderDate = o.OrderDate,
                TotalAmount = o.TotalAmount,
                Status = o.Status,
                CustomerName = o.User?.FullName,
                Items = o.OrderItems.Select(oi => new OrderItemDto
                {
                    ProductId = oi.ProductId,
                    ProductName = oi.ProductName,
                    Quantity = oi.Quantity,
                    Price = oi.Price,
                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
                        ? $"{baseUrl}{oi.Product.ImageUrl}"
                        : null,
                    SellerName = oi.Product?.Seller?.FullName
                }).ToList()
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/order/seller/{sellerId} (Admin only)
        [Authorize(Roles = "Admin")]
        [HttpGet("seller/{sellerId}")]
        public async Task<IActionResult> GetOrdersBySellerId(string sellerId)
        {
            var orders = await _orderRepository.GetOrdersBySellerAsync(sellerId);
            var baseUrl = $"{Request.Scheme}://{Request.Host}";

            var dtos = orders.Select(o => new OrderDto
            {
                OrderId = o.OrderId,
                OrderDate = o.OrderDate,
                TotalAmount = o.TotalAmount,
                Status = o.Status,
                CustomerName = o.User?.FullName,
                Items = o.OrderItems.Select(oi => new OrderItemDto
                {
                    ProductId = oi.ProductId,
                    ProductName = oi.ProductName,
                    Quantity = oi.Quantity,
                    Price = oi.Price,
                    ImageUrl = oi.Product != null && !string.IsNullOrEmpty(oi.Product.ImageUrl)
                        ? $"{baseUrl}{oi.Product.ImageUrl}"
                        : null,
                    SellerName = oi.Product?.Seller?.FullName
                }).ToList()
            }).ToList();

            return Ok(dtos);
        }
    }
}

