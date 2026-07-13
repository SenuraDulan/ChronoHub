using ChronoHub.API.Data;
using ChronoHub.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace ChronoHub.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class WishlistController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public WishlistController(ApplicationDbContext context)
        {
            _context = context;
        }

        private string GetUserId()
        {
            return User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? string.Empty;
        }

        [HttpGet]
        public async Task<IActionResult> GetWishlist()
        {
            var userId = GetUserId();
            var wishlist = await _context.Wishlists
                .Include(w => w.WishlistItems)
                .ThenInclude(wi => wi.Product)
                .ThenInclude(p => p.Images)
                .FirstOrDefaultAsync(w => w.UserId == userId);

            if (wishlist == null)
            {
                wishlist = new Wishlist { UserId = userId };
                _context.Wishlists.Add(wishlist);
                await _context.SaveChangesAsync();
            }

            var result = new
            {
                wishlist.Id,
                Items = wishlist.WishlistItems.Select(wi => new
                {
                    wi.Id,
                    ProductId = wi.Product!.Id,
                    ProductName = wi.Product.Name,
                    ProductPrice = wi.Product.Price,
                    ProductImage = wi.Product.Images.FirstOrDefault()?.ImageUrl
                })
            };

            return Ok(result);
        }

        [HttpPost("items")]
        public async Task<IActionResult> AddToWishlist([FromBody] AddToWishlistDto dto)
        {
            var userId = GetUserId();
            var wishlist = await _context.Wishlists.Include(w => w.WishlistItems).FirstOrDefaultAsync(w => w.UserId == userId);

            if (wishlist == null)
            {
                wishlist = new Wishlist { UserId = userId };
                _context.Wishlists.Add(wishlist);
                await _context.SaveChangesAsync();
            }

            if (!wishlist.WishlistItems.Any(wi => wi.ProductId == dto.ProductId))
            {
                wishlist.WishlistItems.Add(new WishlistItem
                {
                    ProductId = dto.ProductId
                });
                await _context.SaveChangesAsync();
            }

            return Ok(new { message = "Added to wishlist" });
        }

        [HttpDelete("items/{itemId}")]
        public async Task<IActionResult> RemoveFromWishlist(int itemId)
        {
            var item = await _context.WishlistItems.FindAsync(itemId);
            if (item != null)
            {
                _context.WishlistItems.Remove(item);
                await _context.SaveChangesAsync();
            }
            return Ok();
        }
    }

    public class AddToWishlistDto
    {
        public int ProductId { get; set; }
    }
}
