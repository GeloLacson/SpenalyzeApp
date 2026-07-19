namespace Spenalyze.Model
{
    public class PlannerAllocationDto
    {
        public int? intPlannerAllocationId { get; set; }

        public int intCategoryId { get; set; }

        public string strCategoryName { get; set; }

        public decimal dblAllocationPercentage { get; set; }
    }
}