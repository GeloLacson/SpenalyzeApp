using Spenalyze.Model;

namespace Spenalyze.BusinessLayer
{
    public interface IAccountBl
    {
        Task<UserDto> RegisterAsync(RegisterDto registerDto);

        Task<UserDto> LoginAsync(LoginDto loginDto);

        Task<UserDto> AuthenticateAsync(string token);

        Task<UserDto> UpdateUserInfo(UserDto user);
    }
}