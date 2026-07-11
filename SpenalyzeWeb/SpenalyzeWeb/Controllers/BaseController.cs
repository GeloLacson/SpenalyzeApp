using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Spenalyze.Model;
using System.Security.Claims;

namespace SpenalyzeWeb.Controllers
{
    [ApiController]
    [Authorize]
    public abstract class BaseController : ControllerBase
    {
        protected Guid CurrentUserId
        {
            get
            {
                var value = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

                if (!Guid.TryParse(value, out Guid guid))
                    throw new UnauthorizedAccessException("Unauthorized.");

                return guid;
            }
        }

        protected IActionResult Success(object? data = null, string message = "Success")
        {
            return Ok(new APIResponseModel<object>
            {
                StatusCode = StatusCodes.Status200OK,
                Success = true,
                Message = message,
                Data = data,
                Timestamp = DateTime.UtcNow.ToString("o")
            });
        }

        protected IActionResult Created(object? data = null, string message = "Created")
        {
            return StatusCode(StatusCodes.Status201Created,
                new APIResponseModel<object>
                {
                    StatusCode = StatusCodes.Status201Created,
                    Success = true,
                    Message = message,
                    Data = data,
                    Timestamp = DateTime.UtcNow.ToString("o")
                });
        }

        protected IActionResult NoContentResult(string message = "Success")
        {
            return Ok(new APIResponseModel<object>
            {
                StatusCode = StatusCodes.Status200OK,
                Success = true,
                Message = message,
                Timestamp = DateTime.UtcNow.ToString("o")
            });
        }
    }
}