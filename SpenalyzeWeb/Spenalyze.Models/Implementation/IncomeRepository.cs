using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using System.Data;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory.Database;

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
            var incomeSelected = _context.tblIncomes.SingleOrDefault(i => i.intIncomeId == income.intIncomeId);
            incomeSelected.dtmIncomeDate = income.dtmIncomeDate;
            incomeSelected.strMonth = income.strMonth;
            incomeSelected.strYear = income.strYear;
            incomeSelected.strCutOff = income.strCutoff;
            incomeSelected.dblAmount = income.dblAmount;
        }

        public async Task SaveIncomeAllocationAsync(Guid guiUserId, List<IncomeAllocationDto> allocations)
        {
            var dataTable = ToDataTable(allocations, guiUserId);

            using (SqlConnection connection = new SqlConnection(_context.Database.GetConnectionString()))
            {
                using (SqlCommand command = new SqlCommand("sp_SaveIncomeAllocations", connection))
                {

                    command.CommandType = CommandType.StoredProcedure;
                    SqlParameter param = new SqlParameter("@Allocations", SqlDbType.Structured)
                    {
                        TypeName = "dbo.udt_Allocations",
                        Value = dataTable
                    };
                    command.Parameters.Add(param);
                    await connection.OpenAsync();
                    await command.ExecuteNonQueryAsync();
                }
            }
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

        private DataTable ToDataTable(List<IncomeAllocationDto> allocations, Guid guiUserId)
        {
            var table = new DataTable();
            table.Columns.Add("intIncomeAllocationId", typeof(int));
            table.Columns.Add("guiUserId", typeof(Guid));
            table.Columns.Add("strAllocationCategory", typeof(string));
            table.Columns.Add("strMonth", typeof(string));
            table.Columns.Add("strYear", typeof(string));
            table.Columns.Add("dblPercentAllocation", typeof(string));

            foreach (var item in allocations)
            {
                table.Rows.Add(
                    item.intIncomeAllocationId ?? 0,
                    guiUserId,
                    item.strAllocationCategory,
                    item.strMonth,
                    item.strYear,
                    item.dblPercentAllocation
                );
            }

            return table;
        }

    }
}
