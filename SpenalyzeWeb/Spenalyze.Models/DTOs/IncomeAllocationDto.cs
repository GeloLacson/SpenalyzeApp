namespace Spenalyze.Model
{
    public class IncomeAllocationDto
    {
        public int? intIncomeAllocationId { get; set; }
        public Guid guiUserId { get; set; }
        public string strAllocationCategory { get; set; }
        public int intIncomeId { get; set; }
        public string strCutOff { get; set; }
        public string dblPercentAllocation { get; set; }
    }
}
