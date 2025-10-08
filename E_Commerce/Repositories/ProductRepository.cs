//using E_Commerce.Authentication;
//using E_Commerce.Models;
//using Microsoft.EntityFrameworkCore;

//namespace E_Commerce.Repositories
//{
//    public class ProductRepository : IProductRepository
//    {
//        private readonly ApplicationDbContext _context;

//        public ProductRepository(ApplicationDbContext context)
//        {
//            _context = context;
//        }

//        public async Task<IEnumerable<Product>> GetAllAsync()
//        {
//            try
//            {
//                return await _context.Products
//                    .Include(p => p.Category)
//                    .Include(p => p.Seller)
//                    .ToListAsync();
//            }
//            catch (Exception e)
//            {
//                throw new Exception(e.Message);
//            }
//        }

//        public async Task<Product?> GetByIdAsync(int id)
//        {
//            try
//            {
//                return await _context.Products
//                    .Include(p => p.Category)
//                    .Include(p => p.Seller)
//                    .FirstOrDefaultAsync(p => p.ProductId == id);
//            }
//            catch (Exception e)
//            {
//                throw new Exception(e.Message);
//            }
//        }

//        public async Task<IEnumerable<Product>> GetByCategoryAsync(int categoryId)
//        {
//            try
//            {
//                return await _context.Products
//                    .Include(p => p.Category)
//                    .Include(p => p.Seller)
//                    .Where(p => p.CategoryId == categoryId)
//                    .ToListAsync();
//            }
//            catch (Exception e)
//            {
//                throw new Exception(e.Message);
//            }
//        }

//        public async Task<IEnumerable<Product>> GetBySellerAsync(string sellerId)
//        {
//            try
//            {
//                return await _context.Products
//                    .Include(p => p.Category)
//                    .Include(p => p.Seller)
//                    .Where(p => p.SellerId == sellerId)
//                    .ToListAsync();
//            }
//            catch (Exception e)
//            {
//                throw new Exception(e.Message);
//            }
//        }

//        public async Task<IEnumerable<Product>> GetByNameAsync(string name)
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.Name.Contains(name))
//                .ToListAsync();
//        }

//        public async Task<IEnumerable<Product>> GetByPriceRangeAsync(decimal minPrice, decimal maxPrice)
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.Price >= minPrice && p.Price <= maxPrice)
//                .ToListAsync();
//        }

//        public async Task<IEnumerable<Product>> GetInStockAsync()
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.Stock > 0)
//                .ToListAsync();
//        }

//        public async Task<IEnumerable<Product>> GetLowStockAsync(int threshold)
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.Stock <= threshold)
//                .ToListAsync();
//        }


//        public async Task AddAsync(Product product)
//        {
//            try
//            {
//                if (product.Price <= 0)
//                    throw new ArgumentException("Price must be greater than zero");

//                if (product.Stock < 0)
//                    throw new ArgumentException("Stock cannot be negative");

//                if (string.IsNullOrEmpty(product.SellerId))
//                    throw new ArgumentException("Product must be assigned to a Seller");

//                await _context.Products.AddAsync(product);
//                await _context.SaveChangesAsync();
//            }
//            catch (Exception e)
//            {
//                throw new Exception(e.Message);
//            }
//        }

//        public async Task UpdateAsync(Product product)
//        {
//            try
//            {
//                if (product.Price <= 0)
//                    throw new ArgumentException("Price must be greater than zero");

//                if (product.Stock < 0)
//                    throw new ArgumentException("Stock cannot be negative");

//                _context.Products.Update(product);
//                await _context.SaveChangesAsync();
//            }
//            catch (Exception e)
//            {
//                throw new Exception(e.Message);
//            }
//        }

//        public async Task DeleteAsync(int id)
//        {
//            try
//            {
//                var product = await _context.Products
//                    .Include(p => p.OrderItems)
//                    .Include(p => p.Reviews)
//                    .FirstOrDefaultAsync(p => p.ProductId == id);

//                if (product != null)
//                {
//                    if (product.OrderItems != null && product.OrderItems.Any())
//                        throw new InvalidOperationException("Cannot delete product because it is linked to existing orders.");

//                    _context.Products.Remove(product);
//                    await _context.SaveChangesAsync();
//                }
//            }
//            catch (Exception e)
//            {
//                throw new Exception(e.Message);
//            }
//        }
//    }
//}

//using E_Commerce.Authentication;
//using E_Commerce.Models;
//using E_Commerce.Repositories.Interfaces;
//using Microsoft.EntityFrameworkCore;

//namespace E_Commerce.Repositories
//{
//    public class ProductRepository : IProductRepository
//    {
//        private readonly ApplicationDbContext _context;

//        public ProductRepository(ApplicationDbContext context)
//        {
//            _context = context;
//        }

//        // Customer: Only Active Products
//        public async Task<IEnumerable<Product>> GetAllForCustomerAsync()
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.IsActive) // Only active
//                .ToListAsync();
//        }

//        // Seller/Admin: Show all (active + inactive)
//        public async Task<IEnumerable<Product>> GetAllForSellerAsync(string sellerId, bool includeInactive = true)
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.SellerId == sellerId && (includeInactive || p.IsActive))
//                .ToListAsync();
//        }

//        public async Task<Product?> GetByIdAsync(int id)
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .FirstOrDefaultAsync(p => p.ProductId == id);
//        }

//        public async Task<IEnumerable<Product>> GetByCategoryAsync(int categoryId)
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.CategoryId == categoryId && p.IsActive)
//                .ToListAsync();
//        }

//        public async Task<IEnumerable<Product>> GetByNameAsync(string name)
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.Name.Contains(name) && p.IsActive)
//                .ToListAsync();
//        }

//        public async Task<IEnumerable<Product>> GetByPriceRangeAsync(decimal minPrice, decimal maxPrice)
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.Price >= minPrice && p.Price <= maxPrice && p.IsActive)
//                .ToListAsync();
//        }

//        public async Task<IEnumerable<Product>> GetInStockAsync()
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.Stock > 0 && p.IsActive)
//                .ToListAsync();
//        }

//        public async Task<IEnumerable<Product>> GetLowStockAsync(int threshold)
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.Stock <= threshold && p.IsActive)
//                .ToListAsync();
//        }

//        public async Task AddAsync(Product product)
//        {
//            if (product.Price <= 0)
//                throw new ArgumentException("Price must be greater than zero");

//            if (product.Stock < 0)
//                throw new ArgumentException("Stock cannot be negative");

//            if (string.IsNullOrEmpty(product.SellerId))
//                throw new ArgumentException("Product must be assigned to a Seller");

//            product.IsActive = true; // default
//            await _context.Products.AddAsync(product);
//            await _context.SaveChangesAsync();
//        }

//        public async Task UpdateAsync(Product product)
//        {
//            if (product.Price <= 0)
//                throw new ArgumentException("Price must be greater than zero");

//            if (product.Stock < 0)
//                throw new ArgumentException("Stock cannot be negative");

//            _context.Products.Update(product);
//            await _context.SaveChangesAsync();
//        }

//        // Soft delete
//        public async Task SoftDeleteAsync(int id)
//        {
//            var product = await _context.Products.FindAsync(id);
//            if (product != null)
//            {
//                product.IsActive = false; // Mark inactive
//                await _context.SaveChangesAsync();
//            }
//        }

//        // NGet products by Category Name
//        public async Task<IEnumerable<Product>> GetByCategoryNameAsync(string categoryName)
//        {
//            return await _context.Products
//                .Include(p => p.Category)
//                .Include(p => p.Seller)
//                .Where(p => p.Category != null
//                            && p.Category.Name.ToLower() == categoryName.ToLower()
//                            && p.IsActive)
//                .ToListAsync();
//        }
//    }
//}

using E_Commerce.Authentication;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace E_Commerce.Repositories
{
    public class ProductRepository : IProductRepository
    {
        private readonly ApplicationDbContext _context;

        public ProductRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        // ✅ Customer: Only Active Products + Include Reviews for Rating Calculation
        public async Task<IEnumerable<Product>> GetAllForCustomerAsync()
        {
            return await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.Reviews) // Include Reviews to compute rating
                .Where(p => p.IsActive)
                .ToListAsync();
        }

        // ✅ Seller/Admin: Show all (active + inactive) + Include Reviews for rating
        public async Task<IEnumerable<Product>> GetAllForSellerAsync(string sellerId, bool includeInactive = true)
        {
            return await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.Reviews)
                .Where(p => p.SellerId == sellerId && (includeInactive || p.IsActive))
                .ToListAsync();
        }

        // ✅ Get by Id (include reviews for detailed rating)
        public async Task<Product?> GetByIdAsync(int id)
        {
            return await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.Reviews)
                .FirstOrDefaultAsync(p => p.ProductId == id);
        }

        public async Task<IEnumerable<Product>> GetByCategoryAsync(int categoryId)
        {
            return await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.Reviews)
                .Where(p => p.CategoryId == categoryId && p.IsActive)
                .ToListAsync();
        }

        public async Task<IEnumerable<Product>> GetByNameAsync(string name)
        {
            return await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.Reviews)
                .Where(p => p.Name.Contains(name) && p.IsActive)
                .ToListAsync();
        }

        public async Task<IEnumerable<Product>> GetByPriceRangeAsync(decimal minPrice, decimal maxPrice)
        {
            return await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.Reviews)
                .Where(p => p.Price >= minPrice && p.Price <= maxPrice && p.IsActive)
                .ToListAsync();
        }

        public async Task<IEnumerable<Product>> GetInStockAsync()
        {
            return await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.Reviews)
                .Where(p => p.Stock > 0 && p.IsActive)
                .ToListAsync();
        }

        public async Task<IEnumerable<Product>> GetLowStockAsync(int threshold)
        {
            return await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.Reviews)
                .Where(p => p.Stock <= threshold && p.IsActive)
                .ToListAsync();
        }

        public async Task AddAsync(Product product)
        {
            if (product.Price <= 0)
                throw new ArgumentException("Price must be greater than zero");

            if (product.Stock < 0)
                throw new ArgumentException("Stock cannot be negative");

            if (string.IsNullOrEmpty(product.SellerId))
                throw new ArgumentException("Product must be assigned to a Seller");

            product.IsActive = true; // default
            await _context.Products.AddAsync(product);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(Product product)
        {
            if (product.Price <= 0)
                throw new ArgumentException("Price must be greater than zero");

            if (product.Stock < 0)
                throw new ArgumentException("Stock cannot be negative");

            _context.Products.Update(product);
            await _context.SaveChangesAsync();
        }

        // ✅ Soft delete (mark inactive)
        public async Task SoftDeleteAsync(int id)
        {
            var product = await _context.Products.FindAsync(id);
            if (product != null)
            {
                product.IsActive = false;
                await _context.SaveChangesAsync();
            }
        }

        // ✅ Get products by Category Name (with reviews)
        public async Task<IEnumerable<Product>> GetByCategoryNameAsync(string categoryName)
        {
            return await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Seller)
                .Include(p => p.Reviews)
                .Where(p => p.Category != null
                            && p.Category.Name.ToLower() == categoryName.ToLower()
                            && p.IsActive)
                .ToListAsync();
        }
    }
}
