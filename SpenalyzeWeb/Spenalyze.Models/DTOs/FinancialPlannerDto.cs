namespace Spenalyze.Model
{
    public class FinancialPlannerDto
    {
        public int? intFinancialPlannerId { get; set; }

        public string strPlannerName { get; set; }

        public DateTime dtmEffectiveFrom { get; set; }

        public DateTime dtmEffectiveTo { get; set; }

        public List<CutoffDto> Cutoffs { get; set; } = new();

        public List<FinancialPlannerDetailDto> Details { get; set; } = new();
    }
}