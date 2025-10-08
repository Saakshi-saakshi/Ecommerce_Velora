namespace E_Commerce.DTOs
{
    public class UserProfileDto
    {
        public string Id { get; set; } = null!;
        public string? Username { get; set; }

        public string FullName { get; set; } = null!;
        public string Email { get; set; } = null!;
        public List<string>? Roles { get; set; }
    }
}
