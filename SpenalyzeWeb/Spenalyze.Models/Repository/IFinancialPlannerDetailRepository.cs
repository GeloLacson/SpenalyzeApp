namespace Spenalyze.Model
{
    public interface IFinancialPlannerDetailRepository
    {
        Task AddRangeAsync(List<tblFinancialPlannerDetail> details);

        Task DeleteByPlannerIdAsync(int intFinancialPlannerId);

        Task<List<tblFinancialPlannerDetail>> GetByPlannerIdAsync(int intFinancialPlannerId);

        Task SaveAsync();
    }
}