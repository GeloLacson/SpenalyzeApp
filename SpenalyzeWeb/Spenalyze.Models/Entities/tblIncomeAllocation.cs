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
        public string strMonth { get; set; }
        public string strYear { get; set; }
        public string dblAmount { get; set; }

        public virtual tblUser tblUser { get; set; }
    }
}
