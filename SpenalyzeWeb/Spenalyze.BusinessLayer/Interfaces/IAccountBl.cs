using Spenalyze.Model;

namespace Spenalyze.BusinessLayer
{
    public interface IAccountBl
    {
        Task<UserDto> LoginAsync(LoginDto loginDto);
        Task<UserDto> RegisterAsync(RegisterDto registerDto);
        Task<UserDto> AuthenticateAsync(string token);
        Task<CutoffDto> AddCutOff(CutoffDto cutoff, Guid guiUserId);
        Task<CutoffDto> GetLatestCutoff(Guid guiUserId, DateTime dtmIncomeDate);
        Task<UserDto> UpdateUserInfo(UserDto _user);
    }
}
