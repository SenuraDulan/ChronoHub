using ChronoHub.API.Models;
using Microsoft.AspNetCore.Identity;

namespace ChronoHub.API.Data
{
    public static class DbSeeder
    {
        public static async Task SeedRolesAndAdminAsync(IServiceProvider serviceProvider)
        {
            var userManager = serviceProvider.GetRequiredService<UserManager<ApplicationUser>>();
            var roleManager = serviceProvider.GetRequiredService<RoleManager<IdentityRole>>();

            string[] roleNames = { "Admin", "Customer" };
            foreach (var roleName in roleNames)
            {
                var roleExist = await roleManager.RoleExistsAsync(roleName);
                if (!roleExist)
                {
                    await roleManager.CreateAsync(new IdentityRole(roleName));
                }
            }

            var adminUser = new ApplicationUser
            {
                UserName = "admin@chronohub.com",
                Email = "admin@chronohub.com",
                FullName = "System Admin",
                EmailConfirmed = true
            };

            if (userManager.Users.All(u => u.UserName != adminUser.UserName))
            {
                var user = await userManager.FindByEmailAsync(adminUser.Email);
                if (user == null)
                {
                    await userManager.CreateAsync(adminUser, "Admin@123");
                    await userManager.AddToRoleAsync(adminUser, "Admin");
                }
            }
        }

        public static async Task SeedDataAsync(ApplicationDbContext context)
        {
            if (!context.Categories.Any())
            {
                var categories = new List<Category>
                {
                    new Category { Name = "Sports", Gender = "Men" },
                    new Category { Name = "Formal", Gender = "Men" },
                    new Category { Name = "Leather", Gender = "Men" },
                    new Category { Name = "Silver", Gender = "Men" },
                    new Category { Name = "Gold", Gender = "Men" },
                    new Category { Name = "Premium", Gender = "Men" },
                    new Category { Name = "Luxury", Gender = "Men" },
                    new Category { Name = "Casual", Gender = "Men" },
                    new Category { Name = "Smart Watches", Gender = "Men" },
                    
                    new Category { Name = "Sports", Gender = "Women" },
                    new Category { Name = "Formal", Gender = "Women" },
                    new Category { Name = "Leather", Gender = "Women" },
                    new Category { Name = "Silver", Gender = "Women" },
                    new Category { Name = "Rose Gold", Gender = "Women" },
                    new Category { Name = "Premium", Gender = "Women" },
                    new Category { Name = "Luxury", Gender = "Women" },
                    new Category { Name = "Casual", Gender = "Women" },
                    new Category { Name = "Smart Watches", Gender = "Women" }
                };
                await context.Categories.AddRangeAsync(categories);
                await context.SaveChangesAsync();
            }

            if (!context.Products.Any())
            {
                var catMenLuxury = context.Categories.First(c => c.Name == "Luxury" && c.Gender == "Men");
                var catWomenRoseGold = context.Categories.First(c => c.Name == "Rose Gold" && c.Gender == "Women");

                var products = new List<Product>
                {
                    new Product
                    {
                        Name = "Rolex Submariner",
                        Brand = "Rolex",
                        Gender = "Men",
                        Description = "The Rolex Submariner is a classic luxury watch.",
                        Price = 10500m,
                        Discount = 0,
                        Stock = 5,
                        Warranty = "5 Years",
                        StrapMaterial = "Oystersteel",
                        CategoryId = catMenLuxury.Id,
                        Images = new List<ProductImage>
                        {
                            new ProductImage { ImageUrl = "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=600&auto=format&fit=crop", IsMain = true }
                        }
                    },
                    new Product
                    {
                        Name = "Cartier Tank Francaise",
                        Brand = "Cartier",
                        Gender = "Women",
                        Description = "Elegant rose gold watch.",
                        Price = 4500m,
                        Discount = 200m,
                        Stock = 10,
                        Warranty = "2 Years",
                        StrapMaterial = "Rose Gold",
                        CategoryId = catWomenRoseGold.Id,
                        Images = new List<ProductImage>
                        {
                            new ProductImage { ImageUrl = "https://images.unsplash.com/photo-1587836374828-bc3df9447492?q=80&w=600&auto=format&fit=crop", IsMain = true }
                        }
                    }
                    // Adding more seed data later or keeping it short for brevity
                };
                await context.Products.AddRangeAsync(products);
                await context.SaveChangesAsync();
            }
        }
    }
}
