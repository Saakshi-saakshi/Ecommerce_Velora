using System.ComponentModel.DataAnnotations;

namespace E_Commerce.DTOs
{
    public class ForgotPasswordDto
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; } = null!;
    }
}
