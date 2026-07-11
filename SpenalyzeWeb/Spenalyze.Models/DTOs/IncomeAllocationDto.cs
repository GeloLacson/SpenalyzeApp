namespace Spenalyze.Model
{
    public class IncomeAllocationDto
    {
        public int? intIncomeAllocationId { get; set; }

        public int intIncomeId { get; set; }

        public int intCutoffId { get; set; }

        public int intCategoryId { get; set; }

        public decimal dblAllocationPercent { get; set; }

        public decimal dblAllocatedAmount { get; set; }
    }
}