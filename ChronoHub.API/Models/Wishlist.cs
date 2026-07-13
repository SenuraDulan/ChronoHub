namespace ChronoHub.API.Models
{
    public class Wishlist
    {
        public int Id { get; set; }

        // Foreign Key
        public string UserId { get; set; } = string.Empty;
        public ApplicationUser? User { get; set; }

        // Navigation Properties
        public ICollection<WishlistItem> WishlistItems { get; set; } = new List<WishlistItem>();
    }
}
