using System;
using System.Collections.Generic;

namespace E_Commerce.DTOs
{
    public class OrderDto
    {
        public int OrderId { get; set; }
        public DateTime OrderDate { get; set; }

        public decimal TotalAmount { get; set; }

        // 🔹 New field: Order lifecycle status
        public string Status { get; set; } = "Pending";

        // Customer details (optional)
        public string? CustomerName { get; set; }

        // Order items inside this order
        public List<OrderItemDto>? Items { get; set; }
    }

    public class OrderItemDto
    {
        public int ProductId { get; set; }
        public string? ProductName { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }
        public string? ImageUrl { get; set; }
        public string? SellerName { get; set; }
    }
}
