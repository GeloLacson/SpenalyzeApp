using Microsoft.EntityFrameworkCore;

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
        }

        public async Task AddUserCredentialsAsync(tblUserCredentials userCredentials)
        {
            await _context.tblUserCredentials.AddAsync(userCredentials);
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

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
