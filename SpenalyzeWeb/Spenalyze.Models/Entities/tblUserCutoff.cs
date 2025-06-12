namespace Spenalyze.Model
{
    public class tblUserCutoff
    {
        public int intUserCutoffId { get; set; }
        public Guid guiUserId { get; set; }
        public int int1stCutoffDay { get; set; }
        public int int2ndCutoffDay { get; set; }
        public DateTime dtmCreatedDate { get; set; }

        public virtual tblUser tblUser { get; set; }
    }
}