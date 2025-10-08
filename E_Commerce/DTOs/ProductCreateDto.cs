using System.ComponentModel.DataAnnotations;

namespace E_Commerce.DTOs
{
    // DTO used for POST / PUT (input from client)
    public class ProductCreateDto
    {
        [Required]
        [MaxLength(500)]
        public string Name { get; set; } = null!;

        [Required]
        [MaxLength(5000)]
        public string Description { get; set; } = null!;

        [Range(1, 100000)]
        public decimal Price { get; set; }

        [Range(0, int.MaxValue)]
        public int Stock { get; set; }

        [Required]
        public int CategoryId { get; set; }
    }
}
