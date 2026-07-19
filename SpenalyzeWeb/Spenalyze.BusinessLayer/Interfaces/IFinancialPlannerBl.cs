using Spenalyze.Model;

namespace Spenalyze.BusinessLayer
{
    public interface IFinancialPlannerBl
    {
        Task<List<FinancialPlannerDto>> GetByUserAsync(Guid guiUserId);

        Task<FinancialPlannerDto> GetByIdAsync(Guid guiUserId, int intFinancialPlannerId);

        Task<FinancialPlannerDto> SaveAsync(Guid guiUserId, FinancialPlannerDto dto);

        Task<FinancialPlannerDto> UpdateAsync(Guid guiUserId, FinancialPlannerDto dto);

        Task DeleteAsync(Guid guiUserId, int intFinancialPlannerId);

        Task<FinancialPlannerDto> GetActivePlannerAsync(Guid guiUserId, DateTime dtmIncomeDate);
    }
}