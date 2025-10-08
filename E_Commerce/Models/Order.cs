using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using E_Commerce.Authentication;

namespace E_Commerce.Models
{
    public class Order
    {
        public int OrderId { get; set; }

        public string UserId { get; set; } = null!;
        [ForeignKey("UserId")]
        public ApplicationUser User { get; set; } = null!;

        public DateTime OrderDate { get; set; } = DateTime.UtcNow;

        public decimal TotalAmount { get; set; }

        public string Status { get; set; } = "Pending";

        // Relationships
        public ICollection<OrderItem>? OrderItems { get; set; }
        public Payment? Payment { get; set; }
    }
}
