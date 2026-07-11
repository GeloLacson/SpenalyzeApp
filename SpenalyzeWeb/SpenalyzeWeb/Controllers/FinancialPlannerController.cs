using Microsoft.AspNetCore.Mvc;
using Spenalyze.BusinessLayer;
using Spenalyze.Model;

namespace SpenalyzeWeb.Controllers
{
    [Route("api/financial-planner")]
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

        [HttpGet("{plannerId:int}")]
        public async Task<IActionResult> Get(int plannerId)
        {
            var planner = await _plannerBl.GetByIdAsync(plannerId);

            return Success(planner);
        }

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] FinancialPlannerDto dto)
        {
            var planner = await _plannerBl.SaveAsync(CurrentUserId, dto);

            return Created(planner, "Financial planner created successfully.");
        }

        [HttpPut("{plannerId:int}")]
        public async Task<IActionResult> Put(int plannerId, [FromBody] FinancialPlannerDto dto)
        {
            dto.intFinancialPlannerId = plannerId;

            var planner = await _plannerBl.UpdateAsync(CurrentUserId, dto);

            return Success(planner, "Financial planner updated successfully.");
        }

        [HttpDelete("{plannerId:int}")]
        public async Task<IActionResult> Delete(int plannerId)
        {
            await _plannerBl.DeleteAsync(CurrentUserId, plannerId);

            return NoContentResult("Financial planner deleted successfully.");
        }
    }
}