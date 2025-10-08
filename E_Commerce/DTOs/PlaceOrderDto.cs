public class PlaceOrderDto
{
    public string ShippingAddress { get; set; } = null!;
    public string PaymentMethod { get; set; } = "Card"; // default to Card
}
