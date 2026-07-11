namespace Spenalyze.Model
{
    public class IncomeDto
    {
        public int intIncomeId { get; set; }

        public int intCutoffId { get; set; }

        public DateTime dtmIncomeDate { get; set; }

        public string strIncomeSource { get; set; }

        public decimal dblAmount { get; set; }

        public string? strDescription { get; set; }
    }
}