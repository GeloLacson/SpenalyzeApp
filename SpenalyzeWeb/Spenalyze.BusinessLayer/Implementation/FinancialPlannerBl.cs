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
            var planners = await _plannerRepository.GetByUserAsync(guiUserId);

            return planners.Select(MapToDto).ToList();
        }

        public async Task<FinancialPlannerDto> GetByIdAsync(Guid guiUserId, int intFinancialPlannerId)
        {
            var planner = await _plannerRepository.GetByIdAsync(guiUserId, intFinancialPlannerId);

            if (planner == null)
                throw new KeyNotFoundException("Financial planner not found.");

            return MapToDto(planner);
        }

        public async Task<FinancialPlannerDto> SaveAsync(Guid guiUserId, FinancialPlannerDto dto)
        {
            ValidatePlanner(dto);

            bool overlap = await _plannerRepository.HasDateOverlapAsync(
                guiUserId,
                dto.dtmEffectiveFrom,
                dto.dtmEffectiveTo);

            if (overlap)
                throw new InvalidOperationException("Planner date range overlaps an existing planner.");

            var planner = new tblFinancialPlanner
            {
                guiUserId = guiUserId,
                dtmEffectiveFrom = dto.dtmEffectiveFrom,
                dtmEffectiveTo = dto.dtmEffectiveTo,
                dtmCreatedDate = DateTime.Now
            };

            await _plannerRepository.AddAsync(planner);
            await _plannerRepository.SaveAsync();

            var allocations = dto.allocations.Select(x => new tblPlannerAllocation
            {
                intFinancialPlannerId = planner.intFinancialPlannerId,
                intCategoryId = x.intCategoryId,
                dblAllocationPercentage = x.dblAllocationPercentage
            }).ToList();

            await _plannerRepository.AddPlannerAllocationsAsync(allocations);
            await _plannerRepository.SaveAsync();

            dto.intFinancialPlannerId = planner.intFinancialPlannerId;

            return dto;
        }

        public async Task<FinancialPlannerDto> UpdateAsync(Guid guiUserId, FinancialPlannerDto dto)
        {
            if (!dto.intFinancialPlannerId.HasValue)
                throw new InvalidOperationException("Planner id is required.");

            ValidatePlanner(dto);

            var planner = await _plannerRepository.GetByIdAsync(guiUserId, dto.intFinancialPlannerId.Value);

            if (planner == null)
                throw new KeyNotFoundException("Financial planner not found.");

            bool overlap = await _plannerRepository.HasDateOverlapAsync(
                guiUserId,
                dto.dtmEffectiveFrom,
                dto.dtmEffectiveTo,
                dto.intFinancialPlannerId);

            if (overlap)
                throw new InvalidOperationException("Planner date range overlaps an existing planner.");

            planner.dtmEffectiveFrom = dto.dtmEffectiveFrom;
            planner.dtmEffectiveTo = dto.dtmEffectiveTo;

            await _plannerRepository.UpdateAsync(planner);

            await _plannerRepository.DeletePlannerAllocationsAsync(planner.intFinancialPlannerId);

            var allocations = dto.allocations.Select(x => new tblPlannerAllocation
            {
                intFinancialPlannerId = planner.intFinancialPlannerId,
                intCategoryId = x.intCategoryId,
                dblAllocationPercentage = x.dblAllocationPercentage
            }).ToList();

            await _plannerRepository.AddPlannerAllocationsAsync(allocations);

            await _plannerRepository.SaveAsync();

            return dto;
        }

        public async Task DeleteAsync(Guid guiUserId, int intFinancialPlannerId)
        {
            var planner = await _plannerRepository.GetByIdAsync(guiUserId, intFinancialPlannerId);

            if (planner == null)
                throw new KeyNotFoundException("Financial planner not found.");

            await _plannerRepository.DeleteAsync(planner);
            await _plannerRepository.SaveAsync();
        }

        private static void ValidatePlanner(FinancialPlannerDto dto)
        {
            if (dto.dtmEffectiveFrom > dto.dtmEffectiveTo)
                throw new InvalidOperationException("Effective From cannot be later than Effective To.");

            if (dto.allocations == null || !dto.allocations.Any())
                throw new InvalidOperationException("Planner must contain at least one allocation.");

            if (dto.allocations.GroupBy(x => x.intCategoryId).Any(x => x.Count() > 1))
                throw new InvalidOperationException("Duplicate categories are not allowed.");

            decimal total = dto.allocations.Sum(x => x.dblAllocationPercentage);

            if (Math.Abs(total - 100m) > 0.01m)
                throw new InvalidOperationException("Total allocation must be exactly 100%.");
        }

        private static FinancialPlannerDto MapToDto(tblFinancialPlanner planner)
        {
            return new FinancialPlannerDto
            {
                intFinancialPlannerId = planner.intFinancialPlannerId,
                dtmEffectiveFrom = planner.dtmEffectiveFrom,
                dtmEffectiveTo = planner.dtmEffectiveTo,
                allocations = planner.tblPlannerAllocations
                    .Select(x => new PlannerAllocationDto
                    {
                        intPlannerAllocationId = x.intPlannerAllocationId,
                        intCategoryId = x.intCategoryId,
                        strCategoryName = x.tblCategory.strCategoryName,
                        dblAllocationPercentage = x.dblAllocationPercentage
                    })
                    .ToList()
            };
        }

        public async Task<FinancialPlannerDto> GetActivePlannerAsync(Guid guiUserId, DateTime dtmIncomeDate)
{
    var planner = await _plannerRepository.GetActivePlannerAsync(guiUserId, dtmIncomeDate);

    if (planner == null)
        throw new KeyNotFoundException("No active planner found.");

    return MapToDto(planner);
}
    }
}