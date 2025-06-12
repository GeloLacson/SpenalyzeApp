namespace Spenalyze.Model
{
    public class tblIncome
    {
        public int intIncomeId {  get; set; }
        public Guid guiUserId { get; set; }
        public string strMonth { get; set; }
        public string strYear { get; set; }
        public decimal dblAmount { get; set; }
        public DateTime dtmIncomeDate{ get; set; }
        public DateTime dtmAddedDate { get; set; }

        public virtual tblUser tblUser { get; set; }
    }
}