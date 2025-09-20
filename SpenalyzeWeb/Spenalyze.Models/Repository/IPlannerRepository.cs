using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Spenalyze.Model
{
    public interface IPlannerRepository
    {
        Task LoadPlans(int intIncomeId);
    }
}
