using System.ComponentModel.DataAnnotations;

namespace Spenalyze.Model
{
    public class tblFinancialPlanner
    {
        [Key]
        public int intFinancialPlannerId { get; set; }

        public Guid guiUserId { get; set; }

        public DateTime dtmEffectiveFrom { get; set; }

        public DateTime dtmEffectiveTo { get; set; }

        public DateTime dtmCreatedDate { get; set; }

        public virtual tblUser tblUser { get; set; }

        public virtual ICollection<tblPlannerAllocation> tblPlannerAllocations { get; set; }
    }
}