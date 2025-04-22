using System.ComponentModel.DataAnnotations;

namespace Spenalyze.Model
{
    public class tblUserCredentials
    {
        [Key]
        public int intId { get; set; }
        public Guid guiUserId { get; set; }
        public string strUsername { get; set; }
        public string strPasswordHash { get; set; }
        public string strPasswordSalt { get; set; }
        public DateTime? dtmLastLoginDate { get; set; }

        public virtual tblUser tblUser { get; set; }
    }
}
