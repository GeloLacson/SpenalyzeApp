using Spenalyze.Model;

namespace Spenalyze.Model
{
    public interface IIncomeRepository
    {
        Task AddIncomeAsync(tblIncome income);
        Task<List<IncomeDto>> GetIncomeByUser(Guid guiUserId, string strMonth, string strYear);
        Task SaveIncomeAllocationAsync(List<IncomeAllocationDto> allocations);
        Task EditIncomeAsync(IncomeDto income);
        Task SaveAsync();
    }
}
