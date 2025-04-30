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
        public IncomeBl(IIncomeRepository incomeRepository)
        {
            _incomeRepository = incomeRepository;
        }

        public async Task<IncomeDto> AddIncomeAsync(IncomeDto incomeDto, Guid guiUserId)
        {
            try
            {
                string strMonth = incomeDto.strMonth;
                string strYear = incomeDto.strYear;
                string strCutoff = incomeDto.strCutoff;
                decimal dblAmount = incomeDto.dblAmount;
                var income = new tblIncome()
                {
                    guiUserId = guiUserId,
                    strMonth = strMonth,
                    strYear = strYear,
                    strCutoff = strCutoff,
                    dblAmount = dblAmount,
                    dtmIncomeDate = incomeDto.dtmIncomeDate,
                    dtmAddedDate = DateTime.Now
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

        public async Task<IncomeDto> EditIncomeAsync(IncomeDto incomeDto)
        {
            try
            {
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
