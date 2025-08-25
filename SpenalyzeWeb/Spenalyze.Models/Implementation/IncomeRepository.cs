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

        public async Task<List<IncomeDto>> GetIncomeByUser(Guid guiUserId, string strMonth, string strYear)
        {
            if (string.IsNullOrEmpty(strMonth) && string.IsNullOrEmpty(strYear))
            {
                var cutoff = await _context.tblUserCutOffs.Where(c => c.guiUserId == guiUserId)
                    .OrderByDescending(c => c.dtmCreatedDate).FirstOrDefaultAsync();

                if (cutoff == null)
                {
                    throw new Exception("Cutoff settings not found for user.");
                }

                var result = await _context.tblIncomes.Where(i => i.guiUserId == guiUserId)
                    .OrderBy(i => i.dtmIncomeDate).Select(i => new IncomeDto
                    {
                        intIncomeId = i.intIncomeId,
                        strMonth = i.dtmIncomeDate.Day > cutoff.int2ndCutoffDay ? i.dtmIncomeDate.AddMonths(1).ToString("MMMM") : i.strMonth,
                        strYear = i.strYear,
                        strCutoff = i.strCutOff,
                        dblAmount = i.dblAmount,
                        dtmIncomeDate = i.dtmIncomeDate
                    }).ToListAsync();

                return result;
            }
            else
            {
                var result = await _context.tblIncomes.Where(i => i.guiUserId == guiUserId 
                && i.strMonth == strMonth
                && i.strYear == strYear).Select(i => new IncomeDto
                    {
                        intIncomeId = i.intIncomeId,
                        strMonth = i.strMonth,
                        strYear = i.strYear,
                        strCutoff = i.strCutOff,
                        dblAmount = i.dblAmount,
                        dtmIncomeDate = i.dtmIncomeDate
                    }).ToListAsync();
                return result;
            }
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }

    }
}
