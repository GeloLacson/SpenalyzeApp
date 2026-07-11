using Spenalyze.Model;

namespace Spenalyze.BusinessLayer
{
    public interface IIncomeBl
    {
        Task<IncomeDto> AddIncomeAsync(IncomeDto incomeDto, Guid guiUserId);

        Task<IncomeDto> EditIncomeAsync(IncomeDto incomeDto, Guid guiUserId);

        Task<List<IncomeDto>> GetIncomeByUser(Guid guiUserId);
    }
}