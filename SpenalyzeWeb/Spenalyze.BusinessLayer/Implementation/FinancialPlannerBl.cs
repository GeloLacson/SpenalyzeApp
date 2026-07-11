using Spenalyze.Model;

namespace Spenalyze.BusinessLayer
{
    public class FinancialPlannerBl : IFinancialPlannerBl
    {
        private readonly IFinancialPlannerRepository _plannerRepository;

        public FinancialPlannerBl(IFinancialPlannerRepository plannerRepository)
        {
            _plannerRepository = plannerRepository;
        }

        public async Task<List<FinancialPlannerDto>> GetByUserAsync(Guid guiUserId)
        {
            throw new NotImplementedException();
        }

        public async Task<FinancialPlannerDto?> GetByIdAsync(int intFinancialPlannerId)
        {
            throw new NotImplementedException();
        }

        public async Task<FinancialPlannerDto> SaveAsync(Guid guiUserId, FinancialPlannerDto dto)
        {
            throw new NotImplementedException();
        }

        public async Task<FinancialPlannerDto> UpdateAsync(Guid guiUserId, FinancialPlannerDto dto)
        {
            throw new NotImplementedException();
        }

        public async Task DeleteAsync(Guid guiUserId, int intFinancialPlannerId)
        {
            throw new NotImplementedException();
        }
    }
}