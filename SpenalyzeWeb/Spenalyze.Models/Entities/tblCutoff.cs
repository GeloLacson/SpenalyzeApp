namespace Spenalyze.Model
{
    public class tblCutoff
    {
        public int intCutoffId { get; set; }

        public int intFinancialPlannerId { get; set; }

        public string strCutoffName { get; set; }

        public DateTime dtmStartDate { get; set; }

        public DateTime dtmEndDate { get; set; }

        public virtual tblFinancialPlanner tblFinancialPlanner { get; set; }

        public virtual ICollection<tblIncome> tblIncomes { get; set; }

        public virtual ICollection<tblIncomeAllocation> tblIncomeAllocations { get; set; }

        public virtual ICollection<tblExpense> tblExpenses { get; set; }
    }
}