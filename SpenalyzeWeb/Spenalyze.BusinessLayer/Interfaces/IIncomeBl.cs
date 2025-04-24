using Spenalyze.Model;

namespace Spenalyze.BusinessLayer
{
    public interface IIncomeBl
    {
        Task AddIncomeAsync(IncomeDto incomeDto, Guid guiUserId);
    }
}
