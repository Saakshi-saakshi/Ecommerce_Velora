using System.ComponentModel.DataAnnotations;

namespace E_Commerce.DTOs
{
    public class CategoryDto
    {
        public int CategoryId { get; set; }

        [Required, MaxLength(100)]
        public string Name { get; set; } = null!;
    }
}
