using System.ComponentModel.DataAnnotations;

namespace E_Commerce.DTOs
{
    public class ProductUpdateDto
    {
        [Required]
        [MaxLength(5000)]
        public string Description { get; set; } = null!;

        [Range(1, 100000)]
        public decimal Price { get; set; }

        [Range(0, int.MaxValue)]
        public int Stock { get; set; }

        public string? ImageUrl { get; set; }
    }
}
