using System.ComponentModel.DataAnnotations;

namespace E_Commerce.DTOs
{
    public class CartDto
    {
        public int CartItemId { get; set; }
        public int ProductId { get; set; }

        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "Quantity must be at least 1")]
        public int Quantity { get; set; }

        // To show product details inside cart
        public string? ProductName { get; set; }
        public decimal? Price { get; set; }
        public string? ImageUrl { get; set; }
    }
}
