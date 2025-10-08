namespace E_Commerce.DTOs
{
    public class UpdateUserDto
    {
        public string? FullName { get; set; }      // User can update their name
        public string? SellerName { get; set; }    // Only relevant if role = Seller
        public string? Address { get; set; }       // For Customer/Seller profile updates
    }
}
