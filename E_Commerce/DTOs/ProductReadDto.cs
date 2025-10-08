namespace E_Commerce.DTOs
{
    public class ProductReadDto
    {
        public int ProductId { get; set; }

        public string Name { get; set; } = null!;

        public string Description { get; set; } = null!;

        public decimal Price { get; set; }

        public int Stock { get; set; }

        // New field for frontend badge
        public bool IsOutOfStock { get; set; }

        public string? ImageUrl { get; set; }

        public int CategoryId { get; set; }

        public string? CategoryName { get; set; }

        public string? SellerName { get; set; }
        public double AverageRating { get; set; }
        public int TotalReviews { get; set; }
    }
}
