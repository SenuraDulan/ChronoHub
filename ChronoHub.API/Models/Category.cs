namespace ChronoHub.API.Models
{
    public class Category
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Gender { get; set; } = string.Empty; // Men, Women
        
        // Navigation Properties
        public ICollection<Product> Products { get; set; } = new List<Product>();
    }
}
