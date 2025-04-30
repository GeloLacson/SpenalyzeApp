using Spenalyze.Model;

namespace Spenalyze.Model
{
    public interface IIncomeRepository
    {
        Task AddIncomeAsync(tblIncome income);
        Task<List<IncomeDto>> GetIncomeByUser(Guid userId);
        Task EditIncomeAsync(IncomeDto income);
        Task SaveAsync();
    }
}
