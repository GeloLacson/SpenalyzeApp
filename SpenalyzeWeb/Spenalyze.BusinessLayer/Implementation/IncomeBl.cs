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
        private readonly IAccountRepository _accountRepository;
        public IncomeBl(IIncomeRepository incomeRepository, IAccountRepository accountRepository)
        {
            _incomeRepository = incomeRepository;
            _accountRepository = accountRepository;
        }

        public async Task<IncomeDto> AddIncomeAsync(IncomeDto incomeDto, Guid guiUserId)
        {
            try
            {
                string strMonth = incomeDto.strMonth;
                string strYear = incomeDto.strYear;
                decimal dblAmount = incomeDto.dblAmount;
                var cutoff = await _accountRepository.GetLatestCutoff(guiUserId, incomeDto.dtmIncomeDate.Date);
                if (cutoff == null) {
                    throw new Exception("Cutoff date should be before the date of income");
                }

                string cutoffPeriod = await strGenerateCutoff(incomeDto.dtmIncomeDate, guiUserId);
                var income = new tblIncome()
                {
                    guiUserId = guiUserId,
                    strMonth = strMonth,
                    strYear = strYear,
                    strCutOff = cutoffPeriod,
                    dblAmount = dblAmount,
                    dtmIncomeDate = incomeDto.dtmIncomeDate,
                };
                await _incomeRepository.AddIncomeAsync(income);
                await _incomeRepository.SaveAsync();
                return incomeDto;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public async Task<IncomeDto> EditIncomeAsync(IncomeDto incomeDto, Guid guiUserId)
        {
            try
            {

                string cutoffPeriod = await strGenerateCutoff(incomeDto.dtmIncomeDate, guiUserId);
                incomeDto.strCutoff = cutoffPeriod;

                await _incomeRepository.EditIncomeAsync(incomeDto);
                await _incomeRepository.SaveAsync();
                return incomeDto;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public async Task SaveIncomeAllocationAsync(List<IncomeAllocationDto> allocations)
        {
            await _incomeRepository.SaveIncomeAllocationAsync(allocations);
            await _incomeRepository.SaveAsync();
        }

        public async Task<List<IncomeDto>> GetIncomeByUser(Guid guiUserId, string strMonth, string strYear)
        {
            return await _incomeRepository.GetIncomeByUser(guiUserId, strMonth, strYear);
        }

        private async Task<string> strGenerateCutoff(DateTime dtmIncomeDate, Guid guiUserId)
        {
            try
            {
                var cutoff = await _accountRepository.GetLatestCutoff(guiUserId, dtmIncomeDate);
                if (cutoff == null)
                {
                    throw new Exception("Cutoff date should be before the date of income");
                }
                var dtm1stCutoffDate = new DateTime(dtmIncomeDate.Year, dtmIncomeDate.Month, cutoff.int1stCutoffDay);
                var dtm2ndCutoffDate = new DateTime(dtmIncomeDate.Year, dtmIncomeDate.Month, cutoff.int2ndCutoffDay);
                if (dtmIncomeDate.Date >= dtm2ndCutoffDate.Date.AddMonths(-1) && dtmIncomeDate.Date <= dtm1stCutoffDate)
                {
                    return "1st";
                }
                else if (dtmIncomeDate.Date > dtm1stCutoffDate && dtmIncomeDate.Date <= dtm2ndCutoffDate)
                {
                    return "2nd";
                }
                else
                {
                    return "1st";
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
}
