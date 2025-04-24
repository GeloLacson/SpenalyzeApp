using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Spenalyze.BusinessLayer;
using Spenalyze.Model;
using System.Security.Claims;

namespace SpenalyzeWeb.Controllers
{
    [Route("api/[controller]")]
    [Authorize]
    [ApiController]
    public class IncomeController : ControllerBase
    {
        private readonly IIncomeBl _incomeBl;

        public IncomeController(IIncomeBl incomeBl)
        {
            _incomeBl = incomeBl;
        }
        [HttpGet]
        public IActionResult GetUserIncome()
        {
            string guidString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            return Ok(new { message = $"Welcome {User.Identity.Name}! Successfully Logged in and Authorized" });
        }
        [HttpPost]
        public async Task<IActionResult> AddIncome(IncomeDto incomeDto)
        {
            try
            {
                string guidString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                if (Guid.TryParse(guidString, out Guid guid))
                {
                    await _incomeBl.AddIncomeAsync(incomeDto, guid);
                }
                else
                {
                    return Unauthorized("Invalid or missing NameIdentifier claim.");
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message + ex.InnerException);
            }
            
            return StatusCode(201);
        }
    }
}
