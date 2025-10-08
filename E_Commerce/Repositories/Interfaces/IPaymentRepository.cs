using E_Commerce.Models;

namespace E_Commerce.Repositories.Interfaces
{
    public interface IPaymentRepository
    {
        // Customer makes payment (auto-amount)
        Task<Payment> MakePaymentAsync(string userId, int orderId);

        // Get all payments by customer
        Task<IEnumerable<Payment>> GetPaymentsByCustomerAsync(string customerId);

        // Admin: Get all payments
        Task<IEnumerable<Payment>> GetAllPaymentsAsync();

        // Admin: Get payments by seller
        Task<IEnumerable<Payment>> GetPaymentsBySellerAsync(string sellerId);

        // Get payments by order
        Task<IEnumerable<Payment>> GetPaymentsByOrderAsync(int orderId);
    }
}
