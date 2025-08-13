using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Spenalyze.BusinessLayer;
using System.Security.Claims;
using Spenalyze.Model;
using System;
using Microsoft.AspNetCore.Authorization;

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
                var cutoff = await _accountBl.GetLatestCutoff(user.guiUserId, DateTime.Now);
                return Ok(new APIResponseModel<object>
                {
                    StatusCode = 200,
                    Success = true,
                    Message = "Successfully Login",
                    Data = new { user, cutoff },
                    Timestamp = DateTime.UtcNow.ToString("o")
                });
            }
            catch (Exception ex)
            {
                return Unauthorized(new APIResponseModel<object>
                {
                    StatusCode = 401,
                    Success = false,
                    Message = $"Login failed. {ex.Message}",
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
                var cutoff = await _accountBl.GetLatestCutoff(user.guiUserId, DateTime.Now);
                return Ok(new APIResponseModel<object>
                {
                    StatusCode = 200,
                    Success = true,
                    Message = "Successfully Login",
                    Data = new { user, cutoff },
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

        [HttpPost("savecutoff")]
        [Authorize]
        public async Task<IActionResult> SaveCutoff(CutoffDto cutoff)
        {
            try
            {
                string guidString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                if (Guid.TryParse(guidString, out Guid guid))
                {
                    var cutoffCreated = await _accountBl.AddCutOff(cutoff, guid);
                    return StatusCode(201, new APIResponseModel<CutoffDto>
                    {
                        StatusCode = 201,
                        Success = true,
                        Message = "Insert Successful",
                        Data = cutoffCreated,
                        Timestamp = DateTime.UtcNow.ToString("o")
                    });
                }
                else
                {
                    return Unauthorized(new APIResponseModel<object>
                    {
                        StatusCode = 401,
                        Success = false,
                        Message = "Invalid or missing NameIdentifier claim.",
                        Timestamp = DateTime.UtcNow.ToString("o")
                    });
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, new APIResponseModel<object>
                {
                    StatusCode = 500,
                    Success = false,
                    Message = "Error",
                    Errors = $"{ex.Message} / {ex.StackTrace} / {ex.InnerException?.Message}",
                    Timestamp = DateTime.UtcNow.ToString("o")
                });
            }
        }

        [HttpPut("saveuser")]
        [Authorize]
        public async Task<IActionResult> SaveUser([FromBody] UpdateUserDto _user)
        {
            try
            {
                string guidString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                if (Guid.TryParse(guidString, out Guid guid))
                {
                    var user = new UserDto
                    {
                        strEmail = _user.strEmail,
                        strFirstname = _user.strFirstname,
                        strLastname = _user.strLastname,
                        guiUserId = guid
                    };

                    var updatedUser = await _accountBl.UpdateUserInfo(user);
                    return Ok(new APIResponseModel<object>
                    {
                        StatusCode = 200,
                        Success = true,
                        Message = "Successfully Login",
                        Data = user,
                        Timestamp = DateTime.UtcNow.ToString("o")
                    });
                }
                else
                {
                    return Unauthorized(new APIResponseModel<object>
                    {
                        StatusCode = 401,
                        Success = false,
                        Message = "Invalid or missing NameIdentifier claim.",
                        Timestamp = DateTime.UtcNow.ToString("o")
                    });
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, new APIResponseModel<object>
                {
                    StatusCode = 500,
                    Success = false,
                    Message = "Error",
                    Errors = $"{ex.Message} / {ex.StackTrace} / {ex.InnerException?.Message}",
                    Timestamp = DateTime.UtcNow.ToString("o")
                });
            }
        }
    }
}
