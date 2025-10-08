using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace E_Commerce.Models
{
    public class Category
    {
        public int CategoryId { get; set; }

        [Required, MaxLength(100)]
        public string Name { get; set; } = null!;

        // One-to-many: One Category → Many Products
        public ICollection<Product>? Products { get; set; }
    }
}
