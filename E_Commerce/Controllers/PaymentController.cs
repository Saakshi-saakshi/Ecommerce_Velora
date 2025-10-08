//using E_Commerce.DTOs;
//using E_Commerce.Repositories.Interfaces;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;
//using System.Security.Claims;

//namespace E_Commerce.Controllers
//{
//    [Route("api/[controller]")]
//    [ApiController]
//    public class PaymentController : ControllerBase
//    {
//        private readonly IPaymentRepository _paymentRepository;
//        private readonly ILogger<PaymentController> _logger;

//        public PaymentController(IPaymentRepository paymentRepository, ILogger<PaymentController> logger)
//        {
//            _paymentRepository = paymentRepository;
//            _logger = logger;
//        }

//        // POST: api/payment/make (Customer makes payment)
//        [Authorize(Roles = "Customer")]
//        [HttpPost("make")]
//        public async Task<IActionResult> MakePayment([FromBody] PaymentDto dto)
//        {
//            try
//            {
//                var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//                var payment = await _paymentRepository.MakePaymentAsync(customerId, dto.OrderId);

//                var result = new PaymentDto
//                {
//                    PaymentId = payment.PaymentId,
//                    OrderId = payment.OrderId,
//                    Amount = payment.Amount,
//                    Status = payment.Status,
//                    PaymentDate = payment.PaymentDate
//                };

//                _logger.LogInformation("Payment {PaymentId} made for Order {OrderId} by Customer {CustomerId}", payment.PaymentId, payment.OrderId, customerId);

//                return Ok(new { message = "Payment successful", payment = result });
//            }
//            catch (Exception ex)
//            {
//                _logger.LogError(ex, "Error making payment for Order {OrderId} by Customer {CustomerId}", dto.OrderId, User.FindFirstValue(ClaimTypes.NameIdentifier));
//                return StatusCode(500, new { message = "Error making payment", detail = ex.Message });
//            }
//        }

//        // GET: api/payment/my (Customer’s own payments)
//        [Authorize(Roles = "Customer")]
//        [HttpGet("my")]
//        public async Task<IActionResult> GetMyPaymentsAsCustomer()
//        {
//            var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//            var payments = await _paymentRepository.GetPaymentsByCustomerAsync(customerId);

//            var dtos = payments.Select(p => new PaymentDto
//            {
//                PaymentId = p.PaymentId,
//                OrderId = p.OrderId,
//                Amount = p.Amount,
//                Status = p.Status,
//                PaymentDate = p.PaymentDate
//            }).ToList();

//            return Ok(dtos);
//        }

//        // GET: api/payment/my-seller (Seller’s own payments)
//        [Authorize(Roles = "Seller")]
//        [HttpGet("my-seller")]
//        public async Task<IActionResult> GetMyPaymentsAsSeller()
//        {
//            var sellerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
//            var payments = await _paymentRepository.GetPaymentsBySellerAsync(sellerId);

//            var dtos = payments.Select(p => new PaymentDto
//            {
//                PaymentId = p.PaymentId,
//                OrderId = p.OrderId,
//                Amount = p.Amount,
//                Status = p.Status,
//                PaymentDate = p.PaymentDate,
//                CustomerName = p.Order.User.FullName // Added
//            }).ToList();

//            return Ok(dtos);
//        }
//        // GET: api/payment/all (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("all")]
//        public async Task<IActionResult> GetAllPayments()
//        {
//            var payments = await _paymentRepository.GetAllPaymentsAsync();

//            var dtos = payments.Select(p => new PaymentDto
//            {
//                PaymentId = p.PaymentId,
//                OrderId = p.OrderId,
//                Amount = p.Amount,
//                Status = p.Status,
//                PaymentDate = p.PaymentDate,
//                CustomerName = p.Order.User.FullName // ✅ Added
//            }).ToList();

//            return Ok(dtos);
//        }


//        // GET: api/payment/customer/{customerId} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("customer/{customerId}")]
//        public async Task<IActionResult> GetPaymentsByCustomerId(string customerId)
//        {
//            var payments = await _paymentRepository.GetPaymentsByCustomerAsync(customerId);
//            var dtos = payments.Select(p => new PaymentDto
//            {
//                PaymentId = p.PaymentId,
//                OrderId = p.OrderId,
//                Amount = p.Amount,
//                Status = p.Status,
//                PaymentDate = p.PaymentDate,
//                CustomerName = p.Order.User.FullName // ✅ Added
//            }).ToList();
//            return Ok(dtos);
//        }


//        // GET: api/payment/seller/{sellerId} (Admin only)
//        [Authorize(Roles = "Admin")]
//        [HttpGet("seller/{sellerId}")]
//        public async Task<IActionResult> GetPaymentsBySellerId(string sellerId)
//        {
//            var payments = await _paymentRepository.GetPaymentsBySellerAsync(sellerId);
//            var dtos = payments.Select(p => new PaymentDto
//            {
//                PaymentId = p.PaymentId,
//                OrderId = p.OrderId,
//                Amount = p.Amount,
//                Status = p.Status,
//                PaymentDate = p.PaymentDate,
//                CustomerName = p.Order.User.FullName // ✅ Added
//            }).ToList();
//            return Ok(dtos);
//        }


//        // GET: api/payment/order/{orderId} (Admin or Customer)
//        [Authorize(Roles = "Admin,Customer")]
//        [HttpGet("order/{orderId}")]
//        public async Task<IActionResult> GetPaymentsByOrderId(int orderId)
//        {
//            var payments = await _paymentRepository.GetPaymentsByOrderAsync(orderId);
//            var dtos = payments.Select(p => new PaymentDto
//            {
//                PaymentId = p.PaymentId,
//                OrderId = p.OrderId,
//                Amount = p.Amount,
//                Status = p.Status,
//                PaymentDate = p.PaymentDate,
//                CustomerName = p.Order.User.FullName // ✅ Added
//            }).ToList();
//            return Ok(dtos);
//        }

//    }
//}

using E_Commerce.DTOs;
using E_Commerce.Repositories.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace E_Commerce.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PaymentController : ControllerBase
    {
        private readonly IPaymentRepository _paymentRepository;
        private readonly ILogger<PaymentController> _logger;

        public PaymentController(IPaymentRepository paymentRepository, ILogger<PaymentController> logger)
        {
            _paymentRepository = paymentRepository;
            _logger = logger;
        }

        // POST: api/payment/make (Customer makes payment)
        [Authorize(Roles = "Customer")]
        [HttpPost("make")]
        public async Task<IActionResult> MakePayment([FromBody] PaymentDto dto)
        {
            try
            {
                var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                var payment = await _paymentRepository.MakePaymentAsync(customerId, dto.OrderId);

                var result = new PaymentDto
                {
                    PaymentId = payment.PaymentId,
                    OrderId = payment.OrderId,
                    Amount = payment.Amount,
                    Status = payment.Status,
                    PaymentDate = payment.PaymentDate
                };

                _logger.LogInformation("Payment {PaymentId} made for Order {OrderId} by Customer {CustomerId}", payment.PaymentId, payment.OrderId, customerId);

                return Ok(new { message = "Payment successful", payment = result });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error making payment for Order {OrderId} by Customer {CustomerId}", dto.OrderId, User.FindFirstValue(ClaimTypes.NameIdentifier));
                return StatusCode(500, new { message = "Error making payment", detail = ex.Message });
            }
        }

        // GET: api/payment/my (Customer’s own payments)
        [Authorize(Roles = "Customer")]
        [HttpGet("my")]
        public async Task<IActionResult> GetMyPaymentsAsCustomer()
        {
            var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var payments = await _paymentRepository.GetPaymentsByCustomerAsync(customerId);

            var dtos = payments.Select(p => new PaymentDto
            {
                PaymentId = p.PaymentId,
                OrderId = p.OrderId,
                Amount = p.Amount,
                Status = p.Status,
                PaymentDate = p.PaymentDate
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/payment/my-seller (Seller’s own payments)
        [Authorize(Roles = "Seller")]
        [HttpGet("my-seller")]
        public async Task<IActionResult> GetMyPaymentsAsSeller()
        {
            var sellerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var payments = await _paymentRepository.GetPaymentsBySellerAsync(sellerId);

            var dtos = payments.Select(p => new PaymentDto
            {
                PaymentId = p.PaymentId,
                OrderId = p.OrderId,
                Amount = p.Amount,
                Status = p.Status,
                PaymentDate = p.PaymentDate,
                CustomerName = p.Order.User.FullName
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/payment/all (Admin only)
        [Authorize(Roles = "Admin")]
        [HttpGet("all")]
        public async Task<IActionResult> GetAllPayments()
        {
            var payments = await _paymentRepository.GetAllPaymentsAsync();

            var dtos = payments.Select(p => new PaymentDto
            {
                PaymentId = p.PaymentId,
                OrderId = p.OrderId,
                Amount = p.Amount,
                Status = p.Status,
                PaymentDate = p.PaymentDate,
                CustomerName = p.Order.User.FullName
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/payment/customer/{customerId} (Admin only)
        [Authorize(Roles = "Admin")]
        [HttpGet("customer/{customerId}")]
        public async Task<IActionResult> GetPaymentsByCustomerId(string customerId)
        {
            var payments = await _paymentRepository.GetPaymentsByCustomerAsync(customerId);

            var dtos = payments.Select(p => new PaymentDto
            {
                PaymentId = p.PaymentId,
                OrderId = p.OrderId,
                Amount = p.Amount,
                Status = p.Status,
                PaymentDate = p.PaymentDate,
                CustomerName = p.Order.User.FullName
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/payment/seller/{sellerId} (Admin only)
        [Authorize(Roles = "Admin")]
        [HttpGet("seller/{sellerId}")]
        public async Task<IActionResult> GetPaymentsBySellerId(string sellerId)
        {
            var payments = await _paymentRepository.GetPaymentsBySellerAsync(sellerId);

            var dtos = payments.Select(p => new PaymentDto
            {
                PaymentId = p.PaymentId,
                OrderId = p.OrderId,
                Amount = p.Amount,
                Status = p.Status,
                PaymentDate = p.PaymentDate,
                CustomerName = p.Order.User.FullName
            }).ToList();

            return Ok(dtos);
        }

        // GET: api/payment/order/{orderId} (Admin or Customer)
        [Authorize(Roles = "Admin,Customer")]
        [HttpGet("order/{orderId}")]
        public async Task<IActionResult> GetPaymentsByOrderId(int orderId)
        {
            var payments = await _paymentRepository.GetPaymentsByOrderAsync(orderId);

            var dtos = payments.Select(p => new PaymentDto
            {
                PaymentId = p.PaymentId,
                OrderId = p.OrderId,
                Amount = p.Amount,
                Status = p.Status,
                PaymentDate = p.PaymentDate,
                CustomerName = p.Order.User.FullName
            }).ToList();

            return Ok(dtos);
        }

        // ✅ NEW: api/payment/by-customer-name/{name} (Admin)
        [Authorize(Roles = "Admin")]
        [HttpGet("by-customer-name/{name}")]
        public async Task<IActionResult> GetPaymentsByCustomerName(string name)
        {
            var payments = await _paymentRepository.GetAllPaymentsAsync();

            var filtered = payments
                .Where(p => p.Order.User != null &&
                            !string.IsNullOrEmpty(p.Order.User.FullName) &&
                            p.Order.User.FullName.Contains(name, StringComparison.OrdinalIgnoreCase))
                .ToList();

            var dtos = filtered.Select(p => new PaymentDto
            {
                PaymentId = p.PaymentId,
                OrderId = p.OrderId,
                Amount = p.Amount,
                Status = p.Status,
                PaymentDate = p.PaymentDate,
                CustomerName = p.Order.User.FullName
            }).ToList();

            return Ok(dtos);
        }

        // ✅ NEW: api/payment/by-seller-name/{name} (Admin)
        [Authorize(Roles = "Admin")]
        [HttpGet("by-seller-name/{name}")]
        public async Task<IActionResult> GetPaymentsBySellerName(string name)
        {
            var payments = await _paymentRepository.GetAllPaymentsAsync();

            var filtered = payments
                .Where(p => p.Order.OrderItems.Any(oi =>
                    oi.Product != null &&
                    oi.Product.Seller != null &&
                    !string.IsNullOrEmpty(oi.Product.Seller.FullName) &&
                    oi.Product.Seller.FullName.Contains(name, StringComparison.OrdinalIgnoreCase)))
                .ToList();

            var dtos = filtered.Select(p => new PaymentDto
            {
                PaymentId = p.PaymentId,
                OrderId = p.OrderId,
                Amount = p.Amount,
                Status = p.Status,
                PaymentDate = p.PaymentDate,
                CustomerName = p.Order.User.FullName
            }).ToList();

            return Ok(dtos);
        }
    }
}
