using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography.X509Certificates;

namespace Spenalyze.Model
{
    public class AccountRepository : IAccountRepository
    {
        private readonly ApplicationDbContext _context;

        public AccountRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task AddUserAsync(tblUser user)
        {
            await _context.tblUsers.AddAsync(user);
            await SaveAsync();
        }

        public async Task AddUserCredentialsAsync(tblUserCredentials userCredentials)
        {
            await _context.tblUserCredentials.AddAsync(userCredentials);
            await SaveAsync();
        }

        public async Task<tblUserCredentials> GetByUsernameAsync(string username)
        {
            var user = await _context.tblUserCredentials
                                 .Include(u=>u.tblUser)
                                 .FirstOrDefaultAsync(uc => uc.strUsername == username);
            if (user != null)
            {
                user.dtmLastLoginDate = DateTime.Now;
                await SaveAsync();
            }
            return user;
        }

        public async Task<tblUser> GetUserByGuid(Guid guiUserId)
        {
            var user = await _context.tblUsers.Include(uc => uc.tblUserCredentials)
                                 .FirstOrDefaultAsync(u => u.guiUserId == guiUserId);
            return user;
        }

        public async Task AddUserCutoff(tblUserCutoff userCutoff)
        {
            await _context.tblUserCutOffs.AddAsync(userCutoff);
            await SaveAsync();
            
        }

        public async Task<tblUserCutoff> GetLatestCutoff(Guid guiUserGuid, DateTime dtmIncomeDate)
        {
            return await _context.tblUserCutOffs.Where(co=>co.dtmCreatedDate <= dtmIncomeDate).OrderByDescending(co=>co.dtmCreatedDate).FirstOrDefaultAsync(co=>co.guiUserId == guiUserGuid) ?? new tblUserCutoff();
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
