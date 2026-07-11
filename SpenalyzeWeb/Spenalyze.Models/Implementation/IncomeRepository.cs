using Microsoft.EntityFrameworkCore;
using System.Data;

namespace Spenalyze.Model
{
    public class IncomeRepository : IIncomeRepository
    {
        private readonly ApplicationDbContext _context;

        public IncomeRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task AddIncomeAsync(tblIncome income)
        {
            await _context.tblIncomes.AddAsync(income);
        }

        public async Task EditIncomeAsync(IncomeDto income)
        {
            var incomeSelected = await _context.tblIncomes
                .SingleOrDefaultAsync(i => i.intIncomeId == income.intIncomeId);

            if (incomeSelected == null)
                return;

            incomeSelected.dtmIncomeDate = income.dtmIncomeDate;
            incomeSelected.intCutoffId = income.intCutoffId;
            incomeSelected.strIncomeSource = income.strIncomeSource;
            incomeSelected.dblAmount = income.dblAmount;
            incomeSelected.strDescription = income.strDescription;
            incomeSelected.dtmUpdatedDate = DateTime.Now;
        }

        public async Task<List<IncomeDto>> GetIncomeByUser(Guid guiUserId)
        {
            return await _context.tblIncomes
                .Where(i => i.guiUserId == guiUserId)
                .OrderByDescending(i => i.dtmIncomeDate)
                .Select(i => new IncomeDto
                {
                    intIncomeId = i.intIncomeId,
                    intCutoffId = i.intCutoffId,
                    dtmIncomeDate = i.dtmIncomeDate,
                    strIncomeSource = i.strIncomeSource,
                    dblAmount = i.dblAmount,
                    strDescription = i.strDescription
                })
                .ToListAsync();
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }


    }
}
