using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Spenalyze.BusinessLayer;
using Spenalyze.Model;
using System.IO;
using System.Security.Claims;

namespace SpenalyzeWeb.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PlannerController : ControllerBase
    {
        private readonly IPlannerBl _plannerBl;
        private static string guidString = "";

        public PlannerController(IPlannerBl plannerBl)
        {
            _plannerBl = plannerBl;
        }

        //[HttpGet("getuserplans")]
        //public async Task<IActionResult> LoadPlans(int intIncomeAllocationId)
        //{
        //    try
        //    {
        //        guidString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        //        if (Guid.TryParse(guidString, out Guid guid))
        //        {
        //            var userPlans = await _plannerBl.LoadPlans();
                  
        //            return Ok(new APIResponseModel<object>
        //            {
        //                StatusCode = 200,
        //                Success = true,
        //                Message = "",
        //                Data = groupedIncome,
        //                Errors = null,
        //                Timestamp = DateTime.UtcNow.ToString("o")
        //            });
        //        }
        //        else
        //        {
        //            return Unauthorized(new APIResponseModel<object>
        //            {
        //                StatusCode = 401,
        //                Success = false,
        //                Message = "Invalid or missing NameIdentifier claim.",
        //                Data = null,
        //                Timestamp = DateTime.UtcNow.ToString("o")
        //            });
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        return StatusCode(500, new APIResponseModel<object>
        //        {
        //            StatusCode = 500,
        //            Success = false,
        //            Message = "Error in planner data",
        //            Data = null,
        //            Errors = $"{ex.Message} / {ex.StackTrace} / {ex.InnerException?.Message}",
        //            Timestamp = DateTime.UtcNow.ToString("o")
        //        });
        //    }
        //}
    }
}
