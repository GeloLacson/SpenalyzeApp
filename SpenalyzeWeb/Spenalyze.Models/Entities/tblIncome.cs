namespace Spenalyze.Model
{
    public class tblIncome
    {
        public int intIncomeId { get; set; }

        public Guid guiUserId { get; set; }

        public int intCutoffId { get; set; }

        public DateTime dtmIncomeDate { get; set; }

        public string strIncomeSource { get; set; }

        public decimal dblAmount { get; set; }

        public string? strDescription { get; set; }

        public DateTime dtmCreatedDate { get; set; }

        public DateTime? dtmUpdatedDate { get; set; }

        public virtual tblUser tblUser { get; set; }

        public virtual tblCutoff tblCutoff { get; set; }

        public virtual ICollection<tblIncomeAllocation> tblIncomeAllocations { get; set; }
    }
}