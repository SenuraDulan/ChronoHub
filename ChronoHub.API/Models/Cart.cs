namespace ChronoHub.API.Models
{
    public class Cart
    {
        public int Id { get; set; }
        
        // Foreign Key
        public string UserId { get; set; } = string.Empty;
        public ApplicationUser? User { get; set; }

        // Navigation Properties
        public ICollection<CartItem> CartItems { get; set; } = new List<CartItem>();
    }
}
