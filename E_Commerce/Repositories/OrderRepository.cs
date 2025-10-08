

//using E_Commerce.Authentication;
//using E_Commerce.Models;
//using Microsoft.EntityFrameworkCore;

//namespace E_Commerce.Repositories
//{
//    public class OrderRepository : IOrderRepository
//    {
//        private readonly ApplicationDbContext _context;

//        public OrderRepository(ApplicationDbContext context)
//        {
//            _context = context;
//        }

//        // Place a new order
//        public async Task<Order> PlaceOrderAsync(string userId)
//        {
//            using var transaction = await _context.Database.BeginTransactionAsync();
//            try
//            {
//                var cart = await _context.ShoppingCarts
//                    .Include(c => c.CartItems)
//                    .ThenInclude(ci => ci.Product)
//                    .FirstOrDefaultAsync(c => c.UserId == userId);

//                if (cart == null || !cart.CartItems.Any())
//                    throw new InvalidOperationException("Cart is empty.");

//                // Validate stock before placing order
//                foreach (var item in cart.CartItems)
//                {
//                    if (item.Quantity > item.Product.Stock)
//                        throw new InvalidOperationException(
//                            $"Not enough stock for {item.Product.Name}. " +
//                            $"Available: {item.Product.Stock}, Requested: {item.Quantity}"
//                        );
//                }

//                // Create order with snapshots
//                var order = new Order
//                {
//                    UserId = userId,
//                    OrderDate = DateTime.Now,
//                    TotalAmount = cart.CartItems.Sum(ci => ci.Product.Price * ci.Quantity),
//                    Status = "Pending",
//                    OrderItems = cart.CartItems.Select(ci => new OrderItem
//                    {
//                        ProductId = ci.ProductId,
//                        Quantity = ci.Quantity,
//                        Price = ci.Product.Price,
//                        ProductName = ci.Product.Name
//                    }).ToList()
//                };

//                _context.Orders.Add(order);

//                // Deduct stock
//                foreach (var item in cart.CartItems)
//                {
//                    item.Product.Stock -= item.Quantity;
//                }

//                // Clear cart
//                _context.CartItems.RemoveRange(cart.CartItems);

//                await _context.SaveChangesAsync();
//                await transaction.CommitAsync();

//                return order;
//            }
//            catch
//            {
//                await transaction.RollbackAsync();
//                throw;
//            }
//        }

//        // ✅ Get all orders by customer (added Product include)
//        public async Task<IEnumerable<Order>> GetOrdersByCustomerAsync(string customerId)
//        {
//            return await _context.Orders
//                .Include(o => o.User)
//                .Include(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product) // ✅ Added
//                .Where(o => o.UserId == customerId)
//                .ToListAsync();
//        }

//        // ✅ Get all orders for a seller (added Product include)
//        public async Task<IEnumerable<Order>> GetOrdersBySellerAsync(string sellerId)
//        {
//            return await _context.Orders
//                .Include(o => o.User)
//                .Include(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product) // ✅ Added
//                .Where(o => o.OrderItems.Any(oi =>
//                    _context.Products.Any(p => p.ProductId == oi.ProductId && p.SellerId == sellerId)))
//                .ToListAsync();
//        }

//        // ✅ Admin: Get all orders (added Product include)
//        public async Task<IEnumerable<Order>> GetAllOrdersAsync()
//        {
//            return await _context.Orders
//                .Include(o => o.User)
//                .Include(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product) // ✅ Added
//                .ToListAsync();
//        }

//        // ✅ Get specific order by Id (added Product include)
//        public async Task<Order?> GetOrderByIdAsync(int orderId)
//        {
//            return await _context.Orders
//                .Include(o => o.User)
//                .Include(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product) // ✅ Added
//                .FirstOrDefaultAsync(o => o.OrderId == orderId);
//        }

//        // ✅ Get orders by product id (added Product include)
//        public async Task<IEnumerable<Order>> GetOrdersByProductAsync(int productId)
//        {
//            return await _context.Orders
//                .Include(o => o.User)
//                .Include(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product) // ✅ Added
//                .Where(o => o.OrderItems.Any(oi => oi.ProductId == productId))
//                .ToListAsync();
//        }

//        // Update order
//        public async Task UpdateAsync(Order order)
//        {
//            _context.Orders.Update(order);
//            await _context.SaveChangesAsync();
//        }
//    }
//}

//using E_Commerce.Authentication;
//using E_Commerce.Models;
//using E_Commerce.Repositories.Interfaces;
//using Microsoft.EntityFrameworkCore;

//namespace E_Commerce.Repositories
//{
//    public class OrderRepository : IOrderRepository
//    {
//        private readonly ApplicationDbContext _context;

//        public OrderRepository(ApplicationDbContext context)
//        {
//            _context = context;
//        }

//        // Place a new order
//        public async Task<Order> PlaceOrderAsync(string userId)
//        {
//            using var transaction = await _context.Database.BeginTransactionAsync();
//            try
//            {
//                var cart = await _context.ShoppingCarts
//                    .Include(c => c.CartItems)
//                    .ThenInclude(ci => ci.Product)
//                    .FirstOrDefaultAsync(c => c.UserId == userId);

//                if (cart == null || !cart.CartItems.Any())
//                    throw new InvalidOperationException("Cart is empty.");

//                foreach (var item in cart.CartItems)
//                {
//                    if (item.Quantity > item.Product.Stock)
//                        throw new InvalidOperationException(
//                            $"Not enough stock for {item.Product.Name}. " +
//                            $"Available: {item.Product.Stock}, Requested: {item.Quantity}"
//                        );
//                }

//                var order = new Order
//                {
//                    UserId = userId,
//                    OrderDate = DateTime.Now,
//                    TotalAmount = cart.CartItems.Sum(ci => ci.Product.Price * ci.Quantity),
//                    Status = "Pending",
//                    OrderItems = cart.CartItems.Select(ci => new OrderItem
//                    {
//                        ProductId = ci.ProductId,
//                        Quantity = ci.Quantity,
//                        Price = ci.Product.Price,
//                        ProductName = ci.Product.Name
//                    }).ToList()
//                };

//                _context.Orders.Add(order);

//                foreach (var item in cart.CartItems)
//                {
//                    item.Product.Stock -= item.Quantity;
//                }

//                _context.CartItems.RemoveRange(cart.CartItems);

//                await _context.SaveChangesAsync();
//                await transaction.CommitAsync();

//                return order;
//            }
//            catch
//            {
//                await transaction.RollbackAsync();
//                throw;
//            }
//        }

//        public async Task<IEnumerable<Order>> GetOrdersByCustomerAsync(string customerId)
//        {
//            return await _context.Orders
//                .Include(o => o.User)
//                .Include(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product)
//                .Where(o => o.UserId == customerId)
//                .ToListAsync();
//        }

//        public async Task<IEnumerable<Order>> GetOrdersBySellerAsync(string sellerId)
//        {
//            return await _context.Orders
//                .Include(o => o.User)
//                .Include(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product)
//                .Where(o => o.OrderItems.Any(oi => oi.Product.SellerId == sellerId))
//                .Select(o => new Order
//                {
//                    OrderId = o.OrderId,
//                    UserId = o.UserId,
//                    OrderDate = o.OrderDate,
//                    TotalAmount = o.OrderItems
//                        .Where(oi => oi.Product.SellerId == sellerId)
//                        .Sum(oi => oi.Price * oi.Quantity),
//                    Status = o.Status,
//                    OrderItems = o.OrderItems
//                        .Where(oi => oi.Product.SellerId == sellerId)
//                        .ToList(),
//                    User = o.User
//                })
//                .ToListAsync();
//        }

//        public async Task<IEnumerable<Order>> GetAllOrdersAsync()
//        {
//            return await _context.Orders
//                .Include(o => o.User)
//                .Include(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product)
//                .ToListAsync();
//        }

//        public async Task<Order?> GetOrderByIdAsync(int orderId)
//        {
//            return await _context.Orders
//                .Include(o => o.User)
//                .Include(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product)
//                .FirstOrDefaultAsync(o => o.OrderId == orderId);
//        }

//        public async Task<IEnumerable<Order>> GetOrdersByProductAsync(int productId)
//        {
//            return await _context.Orders
//                .Include(o => o.User)
//                .Include(o => o.OrderItems)
//                .ThenInclude(oi => oi.Product)
//                .Where(o => o.OrderItems.Any(oi => oi.ProductId == productId))
//                .ToListAsync();
//        }

//        public async Task UpdateAsync(Order order)
//        {
//            _context.Orders.Update(order);
//            await _context.SaveChangesAsync();
//        }

//        // ✅ Added: Check if user purchased a specific product
//        public async Task<bool> HasUserPurchasedProductAsync(string userId, int productId)
//        {
//            return await _context.Orders
//                .Include(o => o.OrderItems)
//                .AnyAsync(o =>
//                    o.UserId == userId &&
//                    o.OrderItems.Any(oi => oi.ProductId == productId) &&
//                    o.Status.ToLower() == "paid");
//        }
//    }
//}

using E_Commerce.Authentication;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace E_Commerce.Repositories
{
    public class OrderRepository : IOrderRepository
    {
        private readonly ApplicationDbContext _context;

        public OrderRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        // Place a new order
        public async Task<Order> PlaceOrderAsync(string userId)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();
            try
            {
                var cart = await _context.ShoppingCarts
                    .Include(c => c.CartItems)
                    .ThenInclude(ci => ci.Product)
                    .FirstOrDefaultAsync(c => c.UserId == userId);

                if (cart == null || !cart.CartItems.Any())
                    throw new InvalidOperationException("Cart is empty.");

                foreach (var item in cart.CartItems)
                {
                    if (item.Quantity > item.Product.Stock)
                        throw new InvalidOperationException(
                            $"Not enough stock for {item.Product.Name}. " +
                            $"Available: {item.Product.Stock}, Requested: {item.Quantity}"
                        );
                }

                var order = new Order
                {
                    UserId = userId,
                    OrderDate = DateTime.Now,
                    TotalAmount = cart.CartItems.Sum(ci => ci.Product.Price * ci.Quantity),
                    Status = "Pending",
                    OrderItems = cart.CartItems.Select(ci => new OrderItem
                    {
                        ProductId = ci.ProductId,
                        Quantity = ci.Quantity,
                        Price = ci.Product.Price,
                        ProductName = ci.Product.Name
                    }).ToList()
                };

                _context.Orders.Add(order);

                foreach (var item in cart.CartItems)
                {
                    item.Product.Stock -= item.Quantity;
                }

                _context.CartItems.RemoveRange(cart.CartItems);

                await _context.SaveChangesAsync();
                await transaction.CommitAsync();

                return order;
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        public async Task<IEnumerable<Order>> GetOrdersByCustomerAsync(string customerId)
        {
            return await _context.Orders
                .Include(o => o.User)
                .Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.Product)
                .Where(o => o.UserId == customerId)
                .ToListAsync();
        }

        public async Task<IEnumerable<Order>> GetOrdersBySellerAsync(string sellerId)
        {
            return await _context.Orders
                .Include(o => o.User)
                .Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.Product)
                .Where(o => o.OrderItems.Any(oi => oi.Product.SellerId == sellerId))
                .Select(o => new Order
                {
                    OrderId = o.OrderId,
                    UserId = o.UserId,
                    OrderDate = o.OrderDate,
                    TotalAmount = o.OrderItems
                        .Where(oi => oi.Product.SellerId == sellerId)
                        .Sum(oi => oi.Price * oi.Quantity),
                    Status = o.Status,
                    OrderItems = o.OrderItems
                        .Where(oi => oi.Product.SellerId == sellerId)
                        .ToList(),
                    User = o.User
                })
                .ToListAsync();
        }

        public async Task<IEnumerable<Order>> GetAllOrdersAsync()
        {
            // ✅ Added Seller include for Admin-side filtering (by seller name)
            return await _context.Orders
                .Include(o => o.User)
                .Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.Product)
                        .ThenInclude(p => p.Seller)
                .ToListAsync();
        }

        public async Task<Order?> GetOrderByIdAsync(int orderId)
        {
            return await _context.Orders
                .Include(o => o.User)
                .Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.Product)
                .FirstOrDefaultAsync(o => o.OrderId == orderId);
        }

        public async Task<IEnumerable<Order>> GetOrdersByProductAsync(int productId)
        {
            return await _context.Orders
                .Include(o => o.User)
                .Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.Product)
                .Where(o => o.OrderItems.Any(oi => oi.ProductId == productId))
                .ToListAsync();
        }

        public async Task UpdateAsync(Order order)
        {
            _context.Orders.Update(order);
            await _context.SaveChangesAsync();
        }

        // ✅ Updated: Check if user purchased product (Delivered orders only)
        public async Task<bool> HasUserPurchasedProductAsync(string userId, int productId)
        {
            return await _context.Orders
                .Include(o => o.OrderItems)
                .AnyAsync(o =>
                    o.UserId == userId &&
                    o.OrderItems.Any(oi => oi.ProductId == productId) &&
                    o.Status.ToLower() == "delivered");
        }
    }
}
