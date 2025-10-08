using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using E_Commerce.Authentication;

namespace E_Commerce.Models
{
    public class Product
    {
        public int ProductId { get; set; }

        [Required, MaxLength(200)]
        public string Name { get; set; } = null!;

        [Required, MaxLength(500)]
        public string Description { get; set; } = null!;

        [Range(1, 100000)]
        public decimal Price { get; set; }

        [Range(0, int.MaxValue)]
        public int Stock { get; set; }

        public string? ImageUrl { get; set; }

        //  NEW field for soft delete
        public bool IsActive { get; set; } = true;

        // Foreign keys
        public int CategoryId { get; set; }

        [ForeignKey("CategoryId")]
        public Category Category { get; set; } = null!;

        public string SellerId { get; set; } = null!;  // FK to ApplicationUser

        [ForeignKey("SellerId")]
        public ApplicationUser Seller { get; set; } = null!;

        // Navigation properties
        public ICollection<OrderItem>? OrderItems { get; set; } // 1 to Many
        public ICollection<Review>? Reviews { get; set; }
        public ICollection<CartItem>? CartItems { get; set; }
    }
}
