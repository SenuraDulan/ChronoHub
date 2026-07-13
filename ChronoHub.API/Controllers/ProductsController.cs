using ChronoHub.API.Data;
using ChronoHub.API.DTOs;
using ChronoHub.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ChronoHub.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProductsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetProducts([FromQuery] string? gender, [FromQuery] string? category, [FromQuery] string? search)
        {
            var query = _context.Products.Include(p => p.Images).Include(p => p.Category).Include(p => p.Reviews).AsQueryable();

            if (!string.IsNullOrEmpty(gender))
                query = query.Where(p => p.Gender.ToLower() == gender.ToLower());
                
            if (!string.IsNullOrEmpty(category))
                query = query.Where(p => p.Category!.Name.ToLower() == category.ToLower());

            if (!string.IsNullOrEmpty(search))
                query = query.Where(p => p.Name.Contains(search) || p.Brand.Contains(search));

            var products = await query.Select(p => new ProductDto
            {
                Id = p.Id,
                Name = p.Name,
                Brand = p.Brand,
                Gender = p.Gender,
                Price = p.Price,
                Discount = p.Discount,
                Description = p.Description,
                Stock = p.Stock,
                CategoryName = p.Category != null ? p.Category.Name : "",
                Warranty = p.Warranty,
                StrapMaterial = p.StrapMaterial,
                Images = p.Images.Select(i => i.ImageUrl).ToList(),
                AverageRating = p.Reviews.Any() ? p.Reviews.Average(r => r.Rating) : 0
            }).ToListAsync();

            return Ok(products);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetProduct(int id)
        {
            var p = await _context.Products.Include(p => p.Images).Include(p => p.Category).Include(p => p.Reviews).FirstOrDefaultAsync(x => x.Id == id);
            
            if (p == null) return NotFound();

            var dto = new ProductDto
            {
                Id = p.Id,
                Name = p.Name,
                Brand = p.Brand,
                Gender = p.Gender,
                Price = p.Price,
                Discount = p.Discount,
                Description = p.Description,
                Stock = p.Stock,
                CategoryName = p.Category != null ? p.Category.Name : "",
                Warranty = p.Warranty,
                StrapMaterial = p.StrapMaterial,
                Images = p.Images.Select(i => i.ImageUrl).ToList(),
                AverageRating = p.Reviews.Any() ? p.Reviews.Average(r => r.Rating) : 0
            };

            return Ok(dto);
        }

        [HttpPost]
        [Microsoft.AspNetCore.Authorization.Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateProduct([FromBody] CreateProductDto dto)
        {
            var product = new Product
            {
                Name = dto.Name,
                Brand = dto.Brand,
                Gender = dto.Gender,
                Description = dto.Description,
                Price = dto.Price,
                Discount = dto.Discount,
                Stock = dto.Stock,
                Warranty = dto.Warranty,
                StrapMaterial = dto.StrapMaterial,
                CategoryId = dto.CategoryId
            };

            if (dto.Images != null && dto.Images.Any())
            {
                product.Images = dto.Images.Select((url, index) => new ProductImage 
                { 
                    ImageUrl = url, 
                    IsMain = index == 0 
                }).ToList();
            }

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetProduct), new { id = product.Id }, product);
        }

        [HttpPut("{id}")]
        [Microsoft.AspNetCore.Authorization.Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateProduct(int id, [FromBody] CreateProductDto dto)
        {
            var product = await _context.Products.Include(p => p.Images).FirstOrDefaultAsync(p => p.Id == id);
            if (product == null) return NotFound();

            product.Name = dto.Name;
            product.Brand = dto.Brand;
            product.Gender = dto.Gender;
            product.Description = dto.Description;
            product.Price = dto.Price;
            product.Discount = dto.Discount;
            product.Stock = dto.Stock;
            product.Warranty = dto.Warranty;
            product.StrapMaterial = dto.StrapMaterial;
            product.CategoryId = dto.CategoryId;

            if (dto.Images != null && dto.Images.Any())
            {
                _context.ProductImages.RemoveRange(product.Images);
                product.Images = dto.Images.Select((url, index) => new ProductImage 
                { 
                    ImageUrl = url, 
                    IsMain = index == 0 
                }).ToList();
            }

            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Microsoft.AspNetCore.Authorization.Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null) return NotFound();

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }

    public class CreateProductDto
    {
        public string Name { get; set; } = string.Empty;
        public string Brand { get; set; } = string.Empty;
        public string Gender { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public decimal Discount { get; set; }
        public int Stock { get; set; }
        public string Warranty { get; set; } = string.Empty;
        public string StrapMaterial { get; set; } = string.Empty;
        public int CategoryId { get; set; }
        public List<string>? Images { get; set; }
    }

    public class ProductDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Brand { get; set; } = string.Empty;
        public string Gender { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public decimal Discount { get; set; }
        public int Stock { get; set; }
        public string CategoryName { get; set; } = string.Empty;
        public string Warranty { get; set; } = string.Empty;
        public string StrapMaterial { get; set; } = string.Empty;
        public List<string> Images { get; set; } = new List<string>();
        public double AverageRating { get; set; }
    }
}
