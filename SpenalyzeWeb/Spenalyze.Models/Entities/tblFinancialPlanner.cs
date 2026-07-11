namespace Spenalyze.Model
{
    public class tblFinancialPlanner
    {
        public int intFinancialPlannerId { get; set; }

        public Guid guiUserId { get; set; }

        public string strPlannerName { get; set; }

        public DateTime dtmEffectiveFrom { get; set; }

        public DateTime dtmEffectiveTo { get; set; }

        public DateTime dtmCreatedDate { get; set; }

        public DateTime? dtmUpdatedDate { get; set; }

        public virtual tblUser tblUser { get; set; }

        public virtual ICollection<tblFinancialPlannerDetail> tblFinancialPlannerDetails { get; set; }

        public virtual ICollection<tblCutoff> tblCutoffs { get; set; }
    }
}