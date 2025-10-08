using System;
using System.ComponentModel.DataAnnotations;

namespace E_Commerce.DTOs
{
    public class ReviewDto
    {
        public int ReviewId { get; set; }

        [Required]
        public int ProductId { get; set; }

        [Required]
        public int Rating { get; set; }   // e.g., 1-5

        public string? Comment { get; set; }

        public string? CustomerName { get; set; }
        public string? UserId { get; set; }
        public string? ProductName { get; set; }


        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}
