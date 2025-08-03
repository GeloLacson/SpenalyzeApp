namespace Spenalyze.Model
{
    public class UserDto
    {
        public Guid guiUserId { get; set; }
        public string strFirstname { get; set; }
        public string strLastname { get; set; }
        public string strUsername { get; set; }
        public string strEmail { get; set; }
        public string strToken { get; set; }
        public DateTime dtmCreatedDate { get; set; }
    }

    public class UpdateUserDto
    {
        public string strFirstname { get; set; }
        public string strLastname { get; set; }
        public string strEmail { get; set; }
    }
}
