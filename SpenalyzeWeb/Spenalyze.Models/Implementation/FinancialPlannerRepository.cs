using Microsoft.EntityFrameworkCore;

namespace Spenalyze.Model
{
    public class FinancialPlannerRepository : IFinancialPlannerRepository
    {
        private readonly ApplicationDbContext _context;

        public FinancialPlannerRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<tblFinancialPlanner>> GetByUserAsync(Guid guiUserId)
        {
            return await _context.tblFinancialPlanners
                .Include(x => x.tblPlannerAllocations)
                    .ThenInclude(x => x.tblCategory)
                .Where(x => x.guiUserId == guiUserId)
                .OrderByDescending(x => x.dtmEffectiveFrom)
                .ToListAsync();
        }

        public async Task<tblFinancialPlanner?> GetByIdAsync(Guid guiUserId, int intFinancialPlannerId)
        {
            return await _context.tblFinancialPlanners
                .Include(x => x.tblPlannerAllocations)
                    .ThenInclude(x => x.tblCategory)
                .FirstOrDefaultAsync(x =>
                    x.guiUserId == guiUserId &&
                    x.intFinancialPlannerId == intFinancialPlannerId);
        }

        public async Task<bool> HasDateOverlapAsync(
            Guid guiUserId,
            DateTime dtmEffectiveFrom,
            DateTime dtmEffectiveTo,
            int? intFinancialPlannerId = null)
        {
            return await _context.tblFinancialPlanners.AnyAsync(x =>
                x.guiUserId == guiUserId &&
                (!intFinancialPlannerId.HasValue || x.intFinancialPlannerId != intFinancialPlannerId) &&
                dtmEffectiveFrom <= x.dtmEffectiveTo &&
                dtmEffectiveTo >= x.dtmEffectiveFrom);
        }

        public async Task AddAsync(tblFinancialPlanner planner)
        {
            await _context.tblFinancialPlanners.AddAsync(planner);
        }

        public Task UpdateAsync(tblFinancialPlanner planner)
        {
            _context.tblFinancialPlanners.Update(planner);
            return Task.CompletedTask;
        }

        public Task DeleteAsync(tblFinancialPlanner planner)
        {
            _context.tblFinancialPlanners.Remove(planner);
            return Task.CompletedTask;
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }

        public async Task<List<tblPlannerAllocation>> GetPlannerAllocationsAsync(int intFinancialPlannerId)
        {
            return await _context.tblPlannerAllocations
                .Where(x => x.intFinancialPlannerId == intFinancialPlannerId)
                .ToListAsync();
        }

        public async Task AddPlannerAllocationsAsync(List<tblPlannerAllocation> allocations)
        {
            await _context.tblPlannerAllocations.AddRangeAsync(allocations);
        }

        public async Task DeletePlannerAllocationsAsync(int intFinancialPlannerId)
        {
            var allocations = await _context.tblPlannerAllocations
                .Where(x => x.intFinancialPlannerId == intFinancialPlannerId)
                .ToListAsync();

            _context.tblPlannerAllocations.RemoveRange(allocations);
        }

        public async Task<tblFinancialPlanner?> GetActivePlannerAsync(Guid guiUserId, DateTime dtmIncomeDate)
        {
            return await _context.tblFinancialPlanners
                .Include(x => x.tblPlannerAllocations)
                    .ThenInclude(x => x.tblCategory)
                .FirstOrDefaultAsync(x =>
                    x.guiUserId == guiUserId &&
                    dtmIncomeDate.Date >= x.dtmEffectiveFrom.Date &&
                    dtmIncomeDate.Date <= x.dtmEffectiveTo.Date);
        }
    }
}