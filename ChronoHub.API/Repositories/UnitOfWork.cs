using ChronoHub.API.Data;
using ChronoHub.API.Interfaces;

namespace ChronoHub.API.Repositories
{
    public class UnitOfWork : IUnitOfWork
    {
        private readonly ApplicationDbContext _context;

        public UnitOfWork(ApplicationDbContext context)
        {
            _context = context;
            Products = new GenericRepository<Models.Product>(_context);
            Categories = new GenericRepository<Models.Category>(_context);
            Orders = new GenericRepository<Models.Order>(_context);
            Reviews = new GenericRepository<Models.Review>(_context);
            Carts = new GenericRepository<Models.Cart>(_context);
            Wishlists = new GenericRepository<Models.Wishlist>(_context);
        }

        public IGenericRepository<Models.Product> Products { get; private set; }
        public IGenericRepository<Models.Category> Categories { get; private set; }
        public IGenericRepository<Models.Order> Orders { get; private set; }
        public IGenericRepository<Models.Review> Reviews { get; private set; }
        public IGenericRepository<Models.Cart> Carts { get; private set; }
        public IGenericRepository<Models.Wishlist> Wishlists { get; private set; }

        public async Task<int> CompleteAsync()
        {
            return await _context.SaveChangesAsync();
        }

        public void Dispose()
        {
            _context.Dispose();
        }
    }
}
