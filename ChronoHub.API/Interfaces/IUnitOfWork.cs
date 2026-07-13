namespace ChronoHub.API.Interfaces
{
    public interface IUnitOfWork : IDisposable
    {
        IGenericRepository<Models.Product> Products { get; }
        IGenericRepository<Models.Category> Categories { get; }
        IGenericRepository<Models.Order> Orders { get; }
        IGenericRepository<Models.Review> Reviews { get; }
        IGenericRepository<Models.Cart> Carts { get; }
        IGenericRepository<Models.Wishlist> Wishlists { get; }
        Task<int> CompleteAsync();
    }
}
