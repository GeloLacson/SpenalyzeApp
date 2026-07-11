namespace Spenalyze.Model
{
    public class tblFinancialPlannerDetail
    {
        public int intFinancialPlannerDetailId { get; set; }

        public int intFinancialPlannerId { get; set; }

        public int intCategoryId { get; set; }

        public decimal dblAllocationPercent { get; set; }

        public virtual tblFinancialPlanner tblFinancialPlanner { get; set; }

        public virtual tblCategory tblCategory { get; set; }
    }
}