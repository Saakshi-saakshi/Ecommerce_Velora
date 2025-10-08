
using System.ComponentModel.DataAnnotations;

namespace E_Commerce.Authentication
{
    public class RegisterModel
    {
        [Required(ErrorMessage = "Full Name is required")]
        public string FullName { get; set; } = null!;

        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "Invalid Email Address")]
        public string Email { get; set; } = null!;

        [Required(ErrorMessage = "Password is required")]
        [MinLength(6, ErrorMessage = "Password must be at least 6 characters")]
        public string Password { get; set; } = null!;

        // Role can be: "Admin", "Seller", "Customer"
        [Required(ErrorMessage = "Role is required")]
        public string Role { get; set; } = "Customer";

        // Seller
        public string? SellerName { get; set; }
        public string? Address { get; set; }
    }
}
