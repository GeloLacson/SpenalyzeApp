namespace Spenalyze.Model
{
    public class IncomeAllocationDto
    {
        public int? intIncomeAllocationId { get; set; }
        public Guid? guiUserId { get; set; }
        public string strAllocationCategory { get; set; }
        public string strMonth { get; set; }
        public string strYear { get; set; }
        public string dblPercentAllocation { get; set; }
    }
}
