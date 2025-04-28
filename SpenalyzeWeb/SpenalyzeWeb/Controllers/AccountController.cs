using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Spenalyze.BusinessLayer;
using Spenalyze.Model;

namespace SpenalyzeWeb.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AccountController : ControllerBase
    {
        private readonly IAccountBl _accountBl;

        public AccountController(IAccountBl accountBl)
        {
            _accountBl = accountBl;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto loginDto)
        {
            try
            {
                var user = await _accountBl.LoginAsync(loginDto);
                return Ok(new APIResponseModel<object> {
                    StatusCode = 200,
                    Success = true,
                    Message = "Successfully Login",
                    Data = user,
                    Timestamp = DateTime.UtcNow.ToString("o")
                });
            }
            catch (Exception ex)
            {
                return Unauthorized(new APIResponseModel<object>
                {
                    StatusCode = 401,
                    Success = false,
                    Message = $"Login failed. { ex.Message }",
                    Data = null,
                    Timestamp = DateTime.UtcNow.ToString("o")
                });
            }
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto registerDto)
        {
            if (registerDto == null
                || string.IsNullOrEmpty(registerDto.strUsername)
                || string.IsNullOrEmpty(registerDto.strPassword)
                || string.IsNullOrEmpty(registerDto.strFirstName)
                || string.IsNullOrEmpty(registerDto.strLastName)
                || string.IsNullOrEmpty(registerDto.strEmail)
            )
            {
                return BadRequest("All fields are required.");
            }

            UserDto registeredUser = await _accountBl.RegisterAsync(registerDto);
            return StatusCode(201, registeredUser);
        }

        [HttpGet("tokenvalidate")]
        public async Task<IActionResult> TokenValidate(string token)
        {
            try
            {
                var user = await _accountBl.AuthenticateAsync(token);
                return Ok(new APIResponseModel<object>
                {
                    StatusCode = 200,
                    Success = true,
                    Message = "Successfully Login",
                    Data = user,
                    Timestamp = DateTime.UtcNow.ToString("o")
                }); 
            }
            catch (Exception ex)
            {
                return Unauthorized(new APIResponseModel<object>
                {
                    StatusCode = 401,
                    Success = false,
                    Message = $"Authenticate failed. {ex.Message}",
                    Data = null,
                    Timestamp = DateTime.UtcNow.ToString("o")
                });
            }
        }
    }
}
