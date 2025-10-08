using E_Commerce.Models;
using System.Threading.Tasks;

namespace E_Commerce.Repositories.Interfaces
{
    public interface ICartRepository
    {
        Task<ShoppingCart?> GetCartByUserIdAsync(string userId);
        Task AddToCartAsync(string userId, int productId, int quantity);
        Task<bool> UpdateCartItemAsync(string userId, int cartItemId, int quantity);
        Task<bool> RemoveItemAsync(string userId, int cartItemId);
        Task ClearCartAsync(string userId);
    }
}
