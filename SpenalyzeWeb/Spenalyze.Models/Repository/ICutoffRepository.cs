namespace Spenalyze.Model
{
    public interface ICutoffRepository
    {
        Task AddRangeAsync(List<tblCutoff> cutoffs);

        Task DeleteByPlannerIdAsync(int intFinancialPlannerId);

        Task<List<tblCutoff>> GetByPlannerIdAsync(int intFinancialPlannerId);

        Task SaveAsync();
    }
}