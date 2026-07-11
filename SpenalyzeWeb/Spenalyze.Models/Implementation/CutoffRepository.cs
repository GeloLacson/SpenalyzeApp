using Microsoft.EntityFrameworkCore;

namespace Spenalyze.Model
{
    public class CutoffRepository : ICutoffRepository
    {
        private readonly ApplicationDbContext _context;

        public CutoffRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task AddRangeAsync(List<tblCutoff> cutoffs)
        {
            await _context.tblCutoffs.AddRangeAsync(cutoffs);
        }

        public async Task DeleteByPlannerIdAsync(int intFinancialPlannerId)
        {
            var cutoffs = await _context.tblCutoffs
                .Where(c => c.intFinancialPlannerId == intFinancialPlannerId)
                .ToListAsync();

            if (cutoffs.Any())
            {
                _context.tblCutoffs.RemoveRange(cutoffs);
            }
        }

        public async Task<List<tblCutoff>> GetByPlannerIdAsync(int intFinancialPlannerId)
        {
            return await _context.tblCutoffs
                .Where(c => c.intFinancialPlannerId == intFinancialPlannerId)
                .OrderBy(c => c.dtmStartDate)
                .ToListAsync();
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}