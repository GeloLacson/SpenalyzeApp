namespace Spenalyze.Model
{
    public class tblCategory
    {
        public int intCategoryId { get; set; }

        public Guid? guiUserId { get; set; }

        public string strCategoryName { get; set; }

        public string? strIcon { get; set; }

        public string? strColor { get; set; }

        public bool bitIsDefault { get; set; }

        public bool bitIsActive { get; set; }

        public DateTime dtmCreatedDate { get; set; }

        public DateTime? dtmUpdatedDate { get; set; }

        public virtual tblUser? tblUser { get; set; }

        public virtual ICollection<tblFinancialPlannerDetail> tblFinancialPlannerDetails { get; set; }

        public virtual ICollection<tblIncomeAllocation> tblIncomeAllocations { get; set; }

        public virtual ICollection<tblExpense> tblExpenses { get; set; }
    }
}