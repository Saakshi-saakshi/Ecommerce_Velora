using E_Commerce.Models;
using System.ComponentModel.DataAnnotations.Schema;

public class OrderItem
{
    public int OrderItemId { get; set; }
    public int OrderId { get; set; }
    [ForeignKey("OrderId")]
    public Order Order { get; set; } = null!;

    public int ProductId { get; set; }
    [ForeignKey("ProductId")]
    public Product Product { get; set; } = null!;

    public int Quantity { get; set; }

    public decimal Price { get; set; }  // snapshot
    public string ProductName { get; set; } = null!;  // snapshot 👈
}
