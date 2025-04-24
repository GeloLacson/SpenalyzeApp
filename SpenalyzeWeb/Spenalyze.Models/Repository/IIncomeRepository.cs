using Spenalyze.Model;

namespace Spenalyze.Model
{
    public interface IIncomeRepository
    {
        Task AddIncomeAsync(tblIncome income);
    }
}
