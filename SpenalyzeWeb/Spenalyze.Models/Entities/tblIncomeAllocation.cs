using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Spenalyze.Model
{
    public class tblIncomeAllocation
    {
        public int intIncomeAllocationId { get; set; }
        public Guid guiUserId { get; set; }
        public string strAllocationCategory { get; set; }
        public int intIncomeId { get; set; }
        public string strCutOff { get; set; }
        public string dblAmount { get; set; }

        public virtual tblIncome tblIncome { get; set; }
        public virtual tblUser tblUser { get; set; }
    }
}
