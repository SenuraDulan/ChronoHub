using ChronoHub.API.Models;
using Microsoft.AspNetCore.Identity;

namespace ChronoHub.API.Helpers
{
    // WARNING: This stores passwords in plain text. This is highly insecure and should only be used for testing/academic purposes as requested.
    public class PlainPasswordHasher : IPasswordHasher<ApplicationUser>
    {
        public string HashPassword(ApplicationUser user, string password)
        {
            // Return the password exactly as it is (no hashing)
            return password;
        }

        public PasswordVerificationResult VerifyHashedPassword(ApplicationUser user, string hashedPassword, string providedPassword)
        {
            // Compare the stored "hash" (which is now plain text) directly with the provided password
            if (hashedPassword == providedPassword)
            {
                return PasswordVerificationResult.Success;
            }
            
            return PasswordVerificationResult.Failed;
        }
    }
}
