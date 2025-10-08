using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using E_Commerce.Authentication;

namespace E_Commerce.Models
{
    public class ShoppingCart
    {
        public int ShoppingCartId { get; set; }

        public string UserId { get; set; } = null!;

        [ForeignKey("UserId")]
        public ApplicationUser User { get; set; } = null!;

        // One-to-many: One Cart → Many CartItems
        public ICollection<CartItem>? CartItems { get; set; }
    }
}
