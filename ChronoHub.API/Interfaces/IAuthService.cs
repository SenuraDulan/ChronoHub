using ChronoHub.API.DTOs;

namespace ChronoHub.API.Interfaces
{
    public interface IAuthService
    {
        Task<AuthResponseDto?> LoginAsync(LoginDto loginDto);
        Task<(bool Succeeded, IEnumerable<string> Errors)> RegisterAsync(RegisterDto registerDto, string role = "Customer");
    }
}
