
using System.ComponentModel.DataAnnotations;

namespace Spenalyze.Model
{
    public class tblUser
    {
        [Key]
        public Guid guiUserId { get; set; }
        public string strFirstname { get; set; }
        public string strLastname { get; set; }
        public string strEmail { get; set; }
        public DateTime dtmCreatedDate { get; set; }

        public virtual tblUserCredentials tblUserCredentials { get; set; }
        public virtual ICollection<tblIncome> tblIncomes { get; set; }
        public virtual ICollection<tblIncomeAllocation> tblIncomeAllocations { get; set; }
        public virtual ICollection<tblUserCutoff> tblUserCutoffs { get; set; }

    }
}
