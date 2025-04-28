using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Spenalyze.Model
{
    public class IncomeDto
    {
        public int intIncomeId { get; set; }
        public string strMonth { get; set; }
        public string strYear { get; set; }
        public string strCutoff { get; set; }
        public Decimal dblAmount { get; set; }
        public DateTime dtmIncomeDate { get; set; }
     
    }
}
