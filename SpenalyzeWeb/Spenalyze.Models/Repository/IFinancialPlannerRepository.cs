namespace Spenalyze.Model
{
    public interface IFinancialPlannerRepository
    {
        Task AddFinancialPlannerAsync(tblFinancialPlanner planner);

        Task UpdateFinancialPlannerAsync(tblFinancialPlanner planner);

        Task DeleteFinancialPlannerAsync(tblFinancialPlanner planner);

        Task<tblFinancialPlanner?> GetByIdAsync(int intFinancialPlannerId);

        Task<List<tblFinancialPlanner>> GetByUserAsync(Guid guiUserId);

        Task<bool> HasOverlappingPlannerAsync(
            Guid guiUserId,
            DateTime dtmEffectiveFrom,
            DateTime dtmEffectiveTo,
            int? intFinancialPlannerId = null);

        Task SaveAsync();
    }
}