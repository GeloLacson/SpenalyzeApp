namespace Spenalyze.Model
{
    public interface IIncomeRepository
    {
        Task AddIncomeAsync(tblIncome income);
        Task EditIncomeAsync(IncomeDto income);
        Task SaveAsync();
        Task<List<IncomeDto>> GetIncomeByUser(Guid guiUserId);
    }
}
