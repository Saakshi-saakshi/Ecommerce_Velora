using E_Commerce.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace E_Commerce.Repositories.Interfaces
{
    public interface IProductRepository
    {
        // For customers - only active products
        Task<IEnumerable<Product>> GetAllForCustomerAsync();

        // For seller/admin - all products (active + inactive)
        Task<IEnumerable<Product>> GetAllForSellerAsync(string sellerId, bool includeInactive = true);

        Task<Product?> GetByIdAsync(int id);
        Task<IEnumerable<Product>> GetByCategoryAsync(int categoryId);
        Task<IEnumerable<Product>> GetByNameAsync(string name);
        Task<IEnumerable<Product>> GetByPriceRangeAsync(decimal minPrice, decimal maxPrice);
        Task<IEnumerable<Product>> GetInStockAsync();
        Task<IEnumerable<Product>> GetLowStockAsync(int threshold);

        Task AddAsync(Product product);
        Task UpdateAsync(Product product);

        // Soft delete instead of hard delete
        Task SoftDeleteAsync(int id);

        // ✅ New method: Get by category name
        Task<IEnumerable<Product>> GetByCategoryNameAsync(string categoryName);
    }
}
