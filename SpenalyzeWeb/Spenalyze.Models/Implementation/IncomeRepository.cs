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

        public async Task AddIncomeAsync(tblIncome income)
        {
            await _context.tblIncomes.AddAsync(income);
        }

    }
}
