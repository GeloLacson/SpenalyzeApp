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
