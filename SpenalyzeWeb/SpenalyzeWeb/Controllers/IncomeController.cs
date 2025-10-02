using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore.Metadata.Internal;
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
        private static string guidString = "";

        public IncomeController(IIncomeBl incomeBl)
        {
            _incomeBl = incomeBl;
        }

        [HttpGet("getuserincome")]
        public async Task<IActionResult> GetUserIncome([FromQuery] string? strMonth, [FromQuery] string? strYear)
        {
            try
            {
                guidString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                if (Guid.TryParse(guidString, out Guid guid))
                {
                    var userIncomes = await _incomeBl.GetIncomeByUser(guid, strMonth, strYear);
                    var groupedIncome = userIncomes.GroupBy(
                        income => new { income.strMonth, income.strYear, income.strCutoff },
                        income => income,
                        (key, group) => new
                        {
                            key.strMonth,
                            key.strYear,
                            key.strCutoff,
                            dblTotalAmount = group.Sum(i => i.dblAmount),
                            Details = group.ToList()
                        }).ToList();
                    return Ok(new APIResponseModel<object>
                    {
                        StatusCode = 200,
                        Success = true,
                        Message = "",
                        Data = groupedIncome,
                        Errors = null,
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
                        Data = null,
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
                    Message = "Error in income data",
                    Data = null,
                    Errors = $"{ex.Message} / {ex.StackTrace} / {ex.InnerException?.Message}",
                    Timestamp = DateTime.UtcNow.ToString("o")
                });
            }

        }

        [HttpPost("saveincomeallocation")]
        public async Task<IActionResult> SaveIncomeAllocation([FromBody]IncomeAllocationDto[] allocations)
        {
            try
            {
                guidString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                if (Guid.TryParse(guidString, out Guid guid))
                {
                    await _incomeBl.SaveIncomeAllocationAsync(guid, allocations.ToList());
                    return Ok(new APIResponseModel<object>
                    {
                        StatusCode = 200,
                        Success = true,
                        Message = "",
                        Data = allocations,
                        Errors = null,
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
                        Data = null,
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
                    Data = null,
                    Errors = $"{ex.Message} / {ex.StackTrace} / {ex.InnerException?.Message}",
                    Timestamp = DateTime.UtcNow.ToString("o")
                });
            }
        }

        [HttpPost("addincome")]
        public async Task<IActionResult> AddIncome(IncomeDto incomeDto)
        {
            try
            {
                if (Guid.TryParse(guidString, out Guid guid))
                {
                    var incomeCreated = await _incomeBl.AddIncomeAsync(incomeDto, guid);
                    return StatusCode(201, new APIResponseModel<IncomeDto>
                    {
                        StatusCode = 201,
                        Success = true,
                        Message = "Insert Successful",
                        Data = incomeCreated,
                        Errors = null,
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
                        Data = null,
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
                    Data = null,
                    Errors = $"{ex.Message} / {ex.StackTrace} / {ex.InnerException?.Message}",
                    Timestamp = DateTime.UtcNow.ToString("o")
                });
            }

        }

        [HttpPut("editincome")]
        public async Task<IActionResult> EditIncome(IncomeDto incomeDto)
        {
            try
            {
                if (Guid.TryParse(guidString, out Guid guid))
                {
                    var incomeUpdated = await _incomeBl.EditIncomeAsync(incomeDto, guid);
                    return StatusCode(201, new APIResponseModel<IncomeDto>
                    {
                        StatusCode = 200,
                        Success = true,
                        Message = "Update Successful",
                        Data = incomeUpdated,
                        Errors = null,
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
                        Data = null,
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
                    Data = null,
                    Errors = $"{ex.Message} / {ex.StackTrace} / {ex.InnerException?.Message}",
                    Timestamp = DateTime.UtcNow.ToString("o")
                });
            }

        }
    }
}
