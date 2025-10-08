using E_Commerce.Authentication;
using E_Commerce.Models;
using E_Commerce.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace E_Commerce.Repositories
{
    public class CategoryRepository : ICategoryRepository
    {
        private readonly ApplicationDbContext _context;

        public CategoryRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Category>> GetAllAsync()
        {
            try
            {
                return await _context.Categories.ToListAsync();
            }
            catch (Exception e)
            {
                throw new Exception(e.Message);
            }
        }

        public async Task<Category?> GetByIdAsync(int id)
        {
            try
            {
                return await _context.Categories.FindAsync(id);
            }
            catch (Exception e)
            {
                throw new Exception(e.Message);
            }
        }

        public async Task AddAsync(Category category)
        {
            try
            {
                //  Prevent duplicate categories
                var exists = await _context.Categories
                    .AnyAsync(c => c.Name.ToLower() == category.Name.ToLower());

                if (exists)
                    throw new InvalidOperationException($"Category '{category.Name}' already exists.");

                await _context.Categories.AddAsync(category);
                await _context.SaveChangesAsync();
            }
            catch (Exception e)
            {
                throw new Exception(e.Message);
            }
        }

        public async Task UpdateAsync(Category category)
        {
            try
            {
                //  Prevent duplicate name on update
                var exists = await _context.Categories
                    .AnyAsync(c => c.CategoryId != category.CategoryId &&
                                   c.Name.ToLower() == category.Name.ToLower());

                if (exists)
                    throw new InvalidOperationException($"Another category with name '{category.Name}' already exists.");

                _context.Categories.Update(category);
                await _context.SaveChangesAsync();
            }
            catch (Exception e)
            {
                throw new Exception(e.Message);
            }
        }

        public async Task DeleteAsync(int id)
        {
            try
            {
                var category = await _context.Categories
                    .Include(c => c.Products)
                    .FirstOrDefaultAsync(c => c.CategoryId == id);

                if (category != null)
                {
                    if (category.Products != null && category.Products.Any())
                        throw new InvalidOperationException("Cannot delete category because products are assigned to it.");

                    _context.Categories.Remove(category);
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
