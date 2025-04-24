using Spenalyze.BusinessLayer;
using Spenalyze.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Spenalyze.BusinessLayer.Implementation
{
    public class IncomeBl : IIncomeBl
    {
        private readonly IIncomeRepository _incomeRepository;
        public IncomeBl(IIncomeRepository incomeRepository) {
            _incomeRepository = incomeRepository;
        }

        public async Task AddIncomeAsync(IncomeDto incomeDto, Guid guiUserId)
        {
            try
            {
                string strMonth = incomeDto.strMonth;
                string strYear = incomeDto.strYear;
                string strCutoff = incomeDto.strCutoff;
                var income = new tblIncome()
                {
                    guiUserId = guiUserId,
                    strMonth = strMonth,
                    strYear = strYear,
                    strCutoff = strCutoff
                };
                await _incomeRepository.AddIncomeAsync(income);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
}
