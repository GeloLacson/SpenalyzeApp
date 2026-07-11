using Microsoft.EntityFrameworkCore;

namespace Spenalyze.Model
{
    public class FinancialPlannerDetailRepository : IFinancialPlannerDetailRepository
    {
        private readonly ApplicationDbContext _context;

        public FinancialPlannerDetailRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task AddRangeAsync(List<tblFinancialPlannerDetail> details)
        {
            await _context.tblFinancialPlannerDetails.AddRangeAsync(details);
        }

        public async Task DeleteByPlannerIdAsync(int intFinancialPlannerId)
        {
            var details = await _context.tblFinancialPlannerDetails
                .Where(d => d.intFinancialPlannerId == intFinancialPlannerId)
                .ToListAsync();

            if (details.Any())
            {
                _context.tblFinancialPlannerDetails.RemoveRange(details);
            }
        }

        public async Task<List<tblFinancialPlannerDetail>> GetByPlannerIdAsync(int intFinancialPlannerId)
        {
            return await _context.tblFinancialPlannerDetails
                .Include(d => d.tblCategory)
                .Where(d => d.intFinancialPlannerId == intFinancialPlannerId)
                .OrderBy(d => d.intFinancialPlannerDetailId)
                .ToListAsync();
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}