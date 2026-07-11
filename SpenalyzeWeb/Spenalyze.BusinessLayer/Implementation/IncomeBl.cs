using Spenalyze.Model;

namespace Spenalyze.BusinessLayer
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
            if (incomeDto == null)
                throw new ArgumentNullException(nameof(incomeDto));

            var income = new tblIncome
            {
                guiUserId = guiUserId,
                intCutoffId = incomeDto.intCutoffId,
                dtmIncomeDate = incomeDto.dtmIncomeDate,
                strIncomeSource = incomeDto.strIncomeSource,
                dblAmount = incomeDto.dblAmount,
                strDescription = incomeDto.strDescription,
                dtmCreatedDate = DateTime.Now
            };

            await _incomeRepository.AddIncomeAsync(income);
            await _incomeRepository.SaveAsync();

            incomeDto.intIncomeId = income.intIncomeId;

            return incomeDto;
        }

        public async Task<IncomeDto> EditIncomeAsync(IncomeDto incomeDto, Guid guiUserId)
        {
            if (incomeDto == null)
                throw new ArgumentNullException(nameof(incomeDto));

            await _incomeRepository.EditIncomeAsync(incomeDto);
            await _incomeRepository.SaveAsync();

            return incomeDto;
        }

        public async Task<List<IncomeDto>> GetIncomeByUser(Guid guiUserId)
        {
            return await _incomeRepository.GetIncomeByUser(guiUserId);
        }
    }
}