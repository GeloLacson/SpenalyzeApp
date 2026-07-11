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
                .AsTracking()
                .Include(u => u.tblUser)
                .FirstOrDefaultAsync(uc => uc.strUsername == username);

            if (user == null)
                return null;

            user.dtmLastLoginDate = DateTime.Now;

            await SaveAsync();

            return user;
        }

        public async Task<tblUser> GetUserByGuid(Guid guiUserId)
        {
            return await _context.tblUsers
                .AsNoTracking()
                .Include(u => u.tblUserCredentials)
                .FirstOrDefaultAsync(u => u.guiUserId == guiUserId);
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}