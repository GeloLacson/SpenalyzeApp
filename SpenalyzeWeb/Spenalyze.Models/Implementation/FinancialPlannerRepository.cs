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

        public async Task AddFinancialPlannerAsync(tblFinancialPlanner planner)
        {
            await _context.tblFinancialPlanners.AddAsync(planner);
        }

        public Task UpdateFinancialPlannerAsync(tblFinancialPlanner planner)
        {
            _context.tblFinancialPlanners.Update(planner);
            return Task.CompletedTask;
        }

        public Task DeleteFinancialPlannerAsync(tblFinancialPlanner planner)
        {
            _context.tblFinancialPlanners.Remove(planner);
            return Task.CompletedTask;
        }

        public async Task<tblFinancialPlanner?> GetByIdAsync(int intFinancialPlannerId)
        {
            return await _context.tblFinancialPlanners
                .Include(p => p.tblFinancialPlannerDetails)
                    .ThenInclude(d => d.tblCategory)
                .Include(p => p.tblCutoffs)
                .FirstOrDefaultAsync(p => p.intFinancialPlannerId == intFinancialPlannerId);
        }

        public async Task<List<tblFinancialPlanner>> GetByUserAsync(Guid guiUserId)
        {
            return await _context.tblFinancialPlanners
                .Where(p => p.guiUserId == guiUserId)
                .OrderByDescending(p => p.dtmEffectiveFrom)
                .ToListAsync();
        }

        public async Task<bool> HasOverlappingPlannerAsync(
            Guid guiUserId,
            DateTime dtmEffectiveFrom,
            DateTime dtmEffectiveTo,
            int? intFinancialPlannerId = null)
        {
            return await _context.tblFinancialPlanners.AnyAsync(p =>
                p.guiUserId == guiUserId &&
                (!intFinancialPlannerId.HasValue || p.intFinancialPlannerId != intFinancialPlannerId.Value) &&
                dtmEffectiveFrom <= p.dtmEffectiveTo &&
                dtmEffectiveTo >= p.dtmEffectiveFrom);
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}