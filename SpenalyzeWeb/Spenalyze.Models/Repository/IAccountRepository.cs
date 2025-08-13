namespace Spenalyze.Model
{
    public interface IAccountRepository
    {
        Task AddUserAsync(tblUser user);
        Task AddUserCredentialsAsync(tblUserCredentials userCredentials);
        Task<tblUserCredentials> GetByUsernameAsync(string username);
        Task<tblUser> GetUserByGuid(Guid guiUserId);
        Task AddUserCutoff(tblUserCutoff userCutoff);
        Task<tblUserCutoff> GetLatestCutoff(Guid guiUserGuid, DateTime dtmIncomeDate);
        Task SaveAsync();
    }
}
