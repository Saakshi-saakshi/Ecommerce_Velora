//using E_Commerce.Authentication;
//using E_Commerce.Models;
//using E_Commerce.Repositories.Interfaces;
//using Microsoft.EntityFrameworkCore;

//namespace E_Commerce.Repositories
//{
//    public class PaymentRepository : IPaymentRepository
//    {
//        private readonly ApplicationDbContext _context;

//        public PaymentRepository(ApplicationDbContext context)
//        {
//            _context = context;
//        }

//        // Customer makes payment (auto-calculated amount)
//        public async Task<Payment> MakePaymentAsync(string userId, int orderId)
//        {
//            using var transaction = await _context.Database.BeginTransactionAsync();
//            try
//            {
//                var order = await _context.Orders
//                    .Include(o => o.OrderItems)
//                    .FirstOrDefaultAsync(o => o.OrderId == orderId && o.UserId == userId);

//                if (order == null)
//                    throw new InvalidOperationException("Order not found or does not belong to this customer.");

//                // auto-calculate total amount
//                var amount = order.OrderItems.Sum(oi => oi.Price * oi.Quantity);

//                if (order.Status == "Paid")
//                    throw new InvalidOperationException("Order is already paid.");

//                // create payment with default Status = "Pending"
//                var payment = new Payment
//                {
//                    OrderId = orderId,
//                    Amount = amount,
//                    PaymentDate = DateTime.Now,
//                    // Status defaults to "Pending" from model
//                    Method = "Card"
//                };

//                _context.Payments.Add(payment);
//                await _context.SaveChangesAsync();

//                // now update status to Paid after saving / successful payment
//                payment.Status = "Paid";
//                order.Status = "Paid";

//                _context.Payments.Update(payment);
//                _context.Orders.Update(order);

//                await _context.SaveChangesAsync();
//                await transaction.CommitAsync();

//                return payment;
//            }
//            catch
//            {
//                await transaction.RollbackAsync();
//                throw;
//            }
//        }


//        // Get all payments by customer
//        public async Task<IEnumerable<Payment>> GetPaymentsByCustomerAsync(string customerId)
//        {
//            return await _context.Payments
//                .Include(p => p.Order)
//                .Where(p => p.Order.UserId == customerId)
//                .ToListAsync();
//        }

//        // Admin: Get all payments
//        public async Task<IEnumerable<Payment>> GetAllPaymentsAsync()
//        {
//            return await _context.Payments
//                .Include(p => p.Order)
//                .ThenInclude(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product)
//                .ToListAsync();
//        }

//        // Admin: Get payments by seller
//        public async Task<IEnumerable<Payment>> GetPaymentsBySellerAsync(string sellerId)
//        {
//            // Payments for orders containing products by that seller
//            return await _context.Payments
//                .Include(p => p.Order)
//                .ThenInclude(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product)
//                .Where(p => p.Order.OrderItems.Any(oi => oi.Product.SellerId == sellerId))
//                .ToListAsync();
//        }

//        // Get payments by order
//        public async Task<IEnumerable<Payment>> GetPaymentsByOrderAsync(int orderId)
//        {
//            return await _context.Payments
//                .Include(p => p.Order)
//                .Where(p => p.OrderId == orderId)
//                .ToListAsync();
//        }
//    }
//}

using E_Commerce.Authentication;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace E_Commerce.Repositories
{
    public class PaymentRepository : IPaymentRepository
    {
        private readonly ApplicationDbContext _context;

        public PaymentRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        // Customer makes payment (auto-calculated amount)
        public async Task<Payment> MakePaymentAsync(string userId, int orderId)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();
            try
            {
                var order = await _context.Orders
                    .Include(o => o.OrderItems)
                    .FirstOrDefaultAsync(o => o.OrderId == orderId && o.UserId == userId);

                if (order == null)
                    throw new InvalidOperationException("Order not found or does not belong to this customer.");

                // auto-calculate total amount
                var amount = order.OrderItems.Sum(oi => oi.Price * oi.Quantity);

                if (order.Status == "Paid")
                    throw new InvalidOperationException("Order is already paid.");

                // create payment with default Status = "Pending"
                var payment = new Payment
                {
                    OrderId = orderId,
                    Amount = amount,
                    PaymentDate = DateTime.Now,
                    // Status defaults to "Pending" from model
                    Method = "Card"
                };

                _context.Payments.Add(payment);
                await _context.SaveChangesAsync();

                // now update status to Paid after saving / successful payment
                payment.Status = "Paid";
                order.Status = "Paid";

                _context.Payments.Update(payment);
                _context.Orders.Update(order);

                await _context.SaveChangesAsync();
                await transaction.CommitAsync();

                return payment;
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        // Get all payments by customer
        public async Task<IEnumerable<Payment>> GetPaymentsByCustomerAsync(string customerId)
        {
            return await _context.Payments
                .Include(p => p.Order)
                    .ThenInclude(o => o.User) // Added to include Customer info
                .Where(p => p.Order.UserId == customerId)
                .ToListAsync();
        }

        // Admin: Get all payments
        public async Task<IEnumerable<Payment>> GetAllPaymentsAsync()
        {
            return await _context.Payments
                .Include(p => p.Order)
                    .ThenInclude(o => o.User) // Include Customer info for admin views
                .Include(p => p.Order)
                    .ThenInclude(o => o.OrderItems)
                    .ThenInclude(oi => oi.Product)
                .ToListAsync();
        }

        // Seller: Get payments by seller
        public async Task<IEnumerable<Payment>> GetPaymentsBySellerAsync(string sellerId)
        {
            // Payments for orders containing products by that seller
            return await _context.Payments
                .Include(p => p.Order)
                    .ThenInclude(o => o.User) // Include Customer info for Seller
                .Include(p => p.Order)

                    .ThenInclude(o => o.OrderItems)
                    .ThenInclude(oi => oi.Product)
                .Where(p => p.Order.OrderItems.Any(oi => oi.Product.SellerId == sellerId))
                .ToListAsync();
        }

        // Get payments by order
        public async Task<IEnumerable<Payment>> GetPaymentsByOrderAsync(int orderId)
        {
            return await _context.Payments
                .Include(p => p.Order)
                    .ThenInclude(o => o.User) //Include Customer info
                .Where(p => p.OrderId == orderId)
                .ToListAsync();
        }
    }
}
