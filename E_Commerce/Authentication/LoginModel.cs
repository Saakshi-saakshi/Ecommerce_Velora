using System.ComponentModel.DataAnnotations;

namespace E_Commerce.Authentication
{
    public class LoginModel
    {
        [Required, EmailAddress]
        public string Email { get; set; } = null!;

        [Required]
        public string Password { get; set; } = null!; // password
    }
}
// test