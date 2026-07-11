namespace Spenalyze.Model
{
    public class tblExpense
    {
        public int intExpenseId { get; set; }

        public Guid guiUserId { get; set; }

        public int intCutoffId { get; set; }

        public int intCategoryId { get; set; }

        public DateTime dtmExpenseDate { get; set; }

        public decimal dblAmount { get; set; }

        public string? strDescription { get; set; }

        public DateTime dtmCreatedDate { get; set; }

        public virtual tblUser tblUser { get; set; }

        public virtual tblCutoff tblCutoff { get; set; }

        public virtual tblCategory tblCategory { get; set; }
    }
}