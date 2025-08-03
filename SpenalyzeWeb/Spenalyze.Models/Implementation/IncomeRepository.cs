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
            var incomeSelected = _context.tblIncomes.SingleOrDefault(i => i.intIncomeId == income.intIncomeId);
            incomeSelected.dtmIncomeDate = income.dtmIncomeDate;
            incomeSelected.strMonth = income.strMonth;
            incomeSelected.strYear = income.strYear;
            incomeSelected.strCutOff = income.strCutoff;
            incomeSelected.dblAmount = income.dblAmount;
            await SaveAsync();
        }

        public async Task<List<IncomeDto>> GetIncomeByUser(Guid userId)
        {
            var cutoff = await _context.tblUserCutOffs.Where(c => c.guiUserId == userId)
                .OrderByDescending(c => c.dtmCreatedDate).FirstOrDefaultAsync();

            if (cutoff == null)
            {
                throw new Exception("Cutoff settings not found for user.");
            }

            var incomes = await _context.tblIncomes.Where(i => i.guiUserId == userId)
                .OrderBy(i => i.dtmIncomeDate).ToListAsync();

            var result = incomes.Select(i =>
            {
                int day = i.dtmIncomeDate.Day;
                string cutoffLabel;

                if (day <= cutoff.int1stCutoffDay)
                    cutoffLabel = "1st";
                else if (day <= cutoff.int2ndCutoffDay)
                    cutoffLabel = "2nd";
                else
                    cutoffLabel = "1st";

                return new IncomeDto
                {
                    intIncomeId = i.intIncomeId,
                    strMonth = i.strMonth,
                    strYear = i.strYear,
                    strCutoff = cutoffLabel,
                    dblAmount = i.dblAmount,
                    dtmIncomeDate = i.dtmIncomeDate
                };
            }).ToList();

            return result;
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }

    }
}
