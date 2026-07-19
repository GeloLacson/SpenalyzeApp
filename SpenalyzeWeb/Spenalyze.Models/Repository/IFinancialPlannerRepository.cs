namespace Spenalyze.Model
{
    public interface IFinancialPlannerRepository
    {
        Task<List<tblFinancialPlanner>> GetByUserAsync(Guid guiUserId);

        Task<tblFinancialPlanner?> GetByIdAsync(Guid guiUserId, int intFinancialPlannerId);

        Task<bool> HasDateOverlapAsync(
            Guid guiUserId,
            DateTime dtmEffectiveFrom,
            DateTime dtmEffectiveTo,
            int? intFinancialPlannerId = null);

        Task AddAsync(tblFinancialPlanner planner);

        Task UpdateAsync(tblFinancialPlanner planner);

        Task DeleteAsync(tblFinancialPlanner planner);

        Task SaveAsync();

        Task AddPlannerAllocationsAsync(List<tblPlannerAllocation> allocations);

        Task DeletePlannerAllocationsAsync(int intFinancialPlannerId);

        Task<List<tblPlannerAllocation>> GetPlannerAllocationsAsync(int intFinancialPlannerId);

        Task<tblFinancialPlanner?> GetActivePlannerAsync(Guid guiUserId, DateTime dtmIncomeDate);
    }
}