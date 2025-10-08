using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.ViewEngines;
using System;
using System.Collections.Generic;
using E_Commerce.Models;
using System.ComponentModel.DataAnnotations;

namespace E_Commerce.Authentication
{
    public class ApplicationUser : IdentityUser
    {
        [Required]
        [MaxLength(150)]
        public string FullName { get; set; } = null!;

        public bool IsSeller { get; set; } = false;

        [MaxLength(120)]
        public string? SellerName { get; set; }

        [MaxLength(300)]
        public string? Address { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        //  Relationships (with business tables)
        public ICollection<Product>? Products { get; set; }
        public ICollection<Order>? Orders { get; set; }
        public ICollection<Review>? Reviews { get; set; }
        public ICollection<ShoppingCart>? ShoppingCarts { get; set; }
    }
}
