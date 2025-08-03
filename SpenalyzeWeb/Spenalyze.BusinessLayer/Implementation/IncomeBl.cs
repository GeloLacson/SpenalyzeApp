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
                var cutoff = await _accountRepository.GetLatestCutoff(guiUserId);
                if (cutoff == null) {
                    throw new Exception("Cutoff should be setup before adding income");
                }

                string cutoffPeriod = incomeDto.dtmIncomeDate.Day >= 1 && incomeDto.dtmIncomeDate.Day <= cutoff.int1stCutoffDay ? "1st Cutoff" : "2nd Cutoff";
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
                var cutoff = await _accountRepository.GetLatestCutoff(guiUserId);
                string cutoffPeriod = incomeDto.dtmIncomeDate.Day >= 1 && incomeDto.dtmIncomeDate.Day <= cutoff.int1stCutoffDay ? "1st Cutoff" : "2nd Cutoff";
                incomeDto.strCutoff = cutoffPeriod;

                await _incomeRepository.EditIncomeAsync(incomeDto);
                return incomeDto;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public async Task<List<IncomeDto>> GetUserIncomes(Guid userId)
        {
            return await _incomeRepository.GetIncomeByUser(userId);
        }
    }
}
