namespace Spenalyze.Model
{
    public class tblIncomeAllocation
    {
        public int intIncomeAllocationId { get; set; }

        public int intIncomeId { get; set; }

        public int intCutoffId { get; set; }

        public int intCategoryId { get; set; }

        public decimal dblAllocationPercent { get; set; }

        public decimal dblAllocatedAmount { get; set; }

        public virtual tblIncome tblIncome { get; set; }

        public virtual tblCutoff tblCutoff { get; set; }

        public virtual tblCategory tblCategory { get; set; }
    }
}