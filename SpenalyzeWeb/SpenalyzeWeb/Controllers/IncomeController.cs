using Microsoft.AspNetCore.Mvc;
using Spenalyze.BusinessLayer;
using Spenalyze.Model;

namespace SpenalyzeWeb.Controllers
{
    [Route("api/income")]
    public class IncomeController : BaseController
    {
        private readonly IIncomeBl _incomeBl;

        public IncomeController(IIncomeBl incomeBl)
        {
            _incomeBl = incomeBl;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            return Success(await _incomeBl.GetIncomeByUser(CurrentUserId));
        }

        [HttpPost]
        public async Task<IActionResult> Post(IncomeDto dto)
        {
            return Created(await _incomeBl.AddIncomeAsync(dto, CurrentUserId));
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Put(int id, IncomeDto dto)
        {
            dto.intIncomeId = id;

            return Success(await _incomeBl.EditIncomeAsync(dto, CurrentUserId));
        }
    }
}