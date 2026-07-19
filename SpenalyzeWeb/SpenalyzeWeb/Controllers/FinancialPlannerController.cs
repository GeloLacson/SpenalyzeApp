using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Spenalyze.BusinessLayer;
using Spenalyze.Model;

namespace SpenalyzeWeb.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class FinancialPlannerController : BaseController
    {
        private readonly IFinancialPlannerBl _plannerBl;

        public FinancialPlannerController(IFinancialPlannerBl plannerBl)
        {
            _plannerBl = plannerBl;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var planners = await _plannerBl.GetByUserAsync(CurrentUserId);

            return Success(planners);
        }

        [HttpGet("{intFinancialPlannerId:int}")]
        public async Task<IActionResult> Get(int intFinancialPlannerId)
        {
            var planner = await _plannerBl.GetByIdAsync(CurrentUserId, intFinancialPlannerId);

            return Success(planner);
        }

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] FinancialPlannerDto dto)
        {
            var planner = await _plannerBl.SaveAsync(CurrentUserId, dto);

            return Created(planner);
        }

        [HttpPut]
        public async Task<IActionResult> Put([FromBody] FinancialPlannerDto dto)
        {
            var planner = await _plannerBl.UpdateAsync(CurrentUserId, dto);

            return Success(planner, "Planner updated successfully.");
        }

        [HttpDelete("{intFinancialPlannerId:int}")]
        public async Task<IActionResult> Delete(int intFinancialPlannerId)
        {
            await _plannerBl.DeleteAsync(CurrentUserId, intFinancialPlannerId);

            return NoContentResult("Planner deleted successfully.");
        }

        [HttpGet("active")]
        public async Task<IActionResult> GetActive([FromQuery] DateTime dtmIncomeDate)
        {
            var planner = await _plannerBl.GetActivePlannerAsync(CurrentUserId, dtmIncomeDate);

            return Success(planner);
        }
    }
}