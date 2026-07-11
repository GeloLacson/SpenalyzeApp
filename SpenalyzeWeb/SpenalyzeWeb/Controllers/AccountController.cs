using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Spenalyze.BusinessLayer;
using Spenalyze.Model;

namespace SpenalyzeWeb.Controllers
{
    [Route("api/[controller]")]
    public class AccountController : BaseController
    {
        private readonly IAccountBl _accountBl;

        public AccountController(IAccountBl accountBl)
        {
            _accountBl = accountBl;
        }

        [AllowAnonymous]
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            return Success(await _accountBl.LoginAsync(dto));
        }

        [AllowAnonymous]
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            return Created(await _accountBl.RegisterAsync(dto));
        }

        [HttpGet("me")]
        public async Task<IActionResult> Me()
        {
            var token = Request.Headers.Authorization.ToString().Replace("Bearer ", "");

            return Success(await _accountBl.AuthenticateAsync(token));
        }

        [HttpPut("me")]
        public async Task<IActionResult> Update(UpdateUserDto dto)
        {
            return Success(await _accountBl.UpdateUserInfo(new UserDto
            {
                guiUserId = CurrentUserId,
                strFirstname = dto.strFirstname,
                strLastname = dto.strLastname,
                strEmail = dto.strEmail
            }));
        }
    }
}