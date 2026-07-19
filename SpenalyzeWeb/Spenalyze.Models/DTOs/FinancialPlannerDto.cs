namespace Spenalyze.Model
{
    public class FinancialPlannerDto
    {
        public int? intFinancialPlannerId { get; set; }

        public DateTime dtmEffectiveFrom { get; set; }

        public DateTime dtmEffectiveTo { get; set; }

        public List<PlannerAllocationDto> allocations { get; set; } = new();
    }
}