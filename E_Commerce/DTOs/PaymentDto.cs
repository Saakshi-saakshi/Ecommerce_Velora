using System;
using System.ComponentModel.DataAnnotations;

namespace E_Commerce.DTOs
{
    public class PaymentDto
    {
        public int PaymentId { get; set; }

        [Required]
        public int OrderId { get; set; }
        public decimal Amount { get; set; }

        public string? Status { get; set; }  // e.g., Paid, Pending

        public DateTime PaymentDate { get; set; } = DateTime.Now;
        public string? CustomerName { get; set; }
    }
}
