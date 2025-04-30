using Microsoft.EntityFrameworkCore;
using Spenalyze.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Spenalyze.Models.Implementation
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
            var incomeSelected = _context.tblIncomes.SingleOrDefault(i=>i.intIncomeId == income.intIncomeId);
            incomeSelected.dtmIncomeDate = income.dtmIncomeDate;
            incomeSelected.strMonth = income.strMonth;
            incomeSelected.strYear = income.strYear;
            incomeSelected.strCutoff = income.strCutoff;
            incomeSelected.dblAmount = income.dblAmount;
            await SaveAsync();
        }

        public async Task<List<IncomeDto>> GetIncomeByUser(Guid userId)
        {
            return await _context.tblIncomes.Where(i => i.guiUserId == userId)
                .Select( i => new IncomeDto
                {
                   intIncomeId = i.intIncomeId,
                   strMonth = i.strMonth,
                   strYear = i.strYear,
                   strCutoff = i.strCutoff,
                   dblAmount = i.dblAmount,
                   dtmIncomeDate = i.dtmIncomeDate,
                }).OrderBy(x=>x.dtmIncomeDate).ToListAsync();
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }

    }
}
