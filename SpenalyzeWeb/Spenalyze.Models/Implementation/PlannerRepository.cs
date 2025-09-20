using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Spenalyze.Model
{
    public class PlannerRepository : IPlannerRepository
    {
        private readonly ApplicationDbContext _context;

        public PlannerRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task LoadPlans(int intIncomeId)
        {
            
        }
    }
}
