using System.ComponentModel.DataAnnotations;

namespace Spenalyze.Model
{
    public class tblPlannerAllocation
    {
        [Key]
        public int intPlannerAllocationId { get; set; }

        public int intFinancialPlannerId { get; set; }

        public int intCategoryId { get; set; }

        public decimal dblAllocationPercentage { get; set; }

        public virtual tblFinancialPlanner tblFinancialPlanner { get; set; }

        public virtual tblCategory tblCategory { get; set; }
    }
}