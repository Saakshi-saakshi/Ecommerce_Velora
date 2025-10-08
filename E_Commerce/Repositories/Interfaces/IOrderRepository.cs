using E_Commerce.Models;

namespace E_Commerce.Repositories.Interfaces
{
    public interface IOrderRepository
    {
        Task<Order> PlaceOrderAsync(string userId);
        Task<IEnumerable<Order>> GetOrdersByCustomerAsync(string customerId);
        Task<IEnumerable<Order>> GetOrdersBySellerAsync(string sellerId);
        Task<IEnumerable<Order>> GetAllOrdersAsync();
        Task<Order?> GetOrderByIdAsync(int orderId);
        Task UpdateAsync(Order order);
        Task<IEnumerable<Order>> GetOrdersByProductAsync(int productId);

        // Added for Review Eligibility Check
        Task<bool> HasUserPurchasedProductAsync(string userId, int productId);
    }
}
