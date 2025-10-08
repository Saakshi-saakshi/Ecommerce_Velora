using E_Commerce.Authentication;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace E_Commerce.Repositories
{
    public class CartRepository : ICartRepository
    {
        private readonly ApplicationDbContext _context;

        public CartRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<ShoppingCart?> GetCartByUserIdAsync(string userId)
        {
            try
            {
                return await _context.ShoppingCarts
                    .Include(c => c.CartItems)
                        .ThenInclude(ci => ci.Product)
                    .FirstOrDefaultAsync(c => c.UserId == userId);
            }
            catch (Exception e)
            {
                throw new Exception(e.Message);
            }
        }

        public async Task AddToCartAsync(string userId, int productId, int quantity)
        {
            try
            {
                if (quantity <= 0)
                    throw new ArgumentException("Quantity must be at least 1");

                var product = await _context.Products.FindAsync(productId);
                if (product == null)
                    throw new InvalidOperationException("Product not found");

                if (quantity > product.Stock)
                    throw new InvalidOperationException($"Not enough stock for {product.Name}. Available: {product.Stock}");

                var cart = await _context.ShoppingCarts
                    .Include(c => c.CartItems)
                    .FirstOrDefaultAsync(c => c.UserId == userId);

                if (cart == null)
                {
                    cart = new ShoppingCart { UserId = userId, CartItems = new List<CartItem>() };
                    _context.ShoppingCarts.Add(cart);
                }

                var existingItem = cart.CartItems.FirstOrDefault(ci => ci.ProductId == productId);
                if (existingItem != null)
                {
                    if (existingItem.Quantity + quantity > product.Stock)
                        throw new InvalidOperationException($"Cannot add more than available stock for {product.Name}");

                    existingItem.Quantity += quantity;
                }
                else
                {
                    cart.CartItems.Add(new CartItem
                    {
                        ProductId = productId,
                        Quantity = quantity
                    });
                }

                await _context.SaveChangesAsync();
            }
            catch (Exception e)
            {
                throw new Exception(e.Message);
            }
        }

        public async Task<bool> UpdateCartItemAsync(string userId, int cartItemId, int quantity)
        {
            try
            {
                if (quantity <= 0)
                    throw new ArgumentException("Quantity must be at least 1");

                var cart = await _context.ShoppingCarts
                    .Include(c => c.CartItems)
                    .ThenInclude(ci => ci.Product)
                    .FirstOrDefaultAsync(c => c.UserId == userId);

                var item = cart?.CartItems.FirstOrDefault(ci => ci.CartItemId == cartItemId);
                if (item == null) return false;

                if (quantity > item.Product.Stock)
                    throw new InvalidOperationException($"Not enough stock for {item.Product.Name}. Available: {item.Product.Stock}");

                item.Quantity = quantity;
                await _context.SaveChangesAsync();
                return true;
            }
            catch (Exception e)
            {
                throw new Exception(e.Message);
            }
        }

        public async Task<bool> RemoveItemAsync(string userId, int cartItemId)
        {
            try
            {
                var cart = await _context.ShoppingCarts
                    .Include(c => c.CartItems)
                    .FirstOrDefaultAsync(c => c.UserId == userId);

                var item = cart?.CartItems.FirstOrDefault(ci => ci.CartItemId == cartItemId);
                if (item == null) return false;

                //  OLD: cart.CartItems.Remove(item);
                _context.CartItems.Remove(item); 

                await _context.SaveChangesAsync();
                return true;
            }
            catch (Exception e)
            {
                throw new Exception(e.Message);
            }
        }

        public async Task ClearCartAsync(string userId)
        {
            try
            {
                var cart = await _context.ShoppingCarts
                    .Include(c => c.CartItems)
                    .FirstOrDefaultAsync(c => c.UserId == userId);

                if (cart != null && cart.CartItems.Any())
                {
                    //  OLD: cart.CartItems.Clear();
                    _context.CartItems.RemoveRange(cart.CartItems); 
                    await _context.SaveChangesAsync();
                }
            }
            catch (Exception e)
            {
                throw new Exception(e.Message);
            }
        }
    }
}
