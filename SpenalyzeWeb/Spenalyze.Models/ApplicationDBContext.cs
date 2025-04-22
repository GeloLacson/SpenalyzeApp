using Microsoft.EntityFrameworkCore;
using Spenalyze.Model.Configuration;

namespace Spenalyze.Model
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfiguration(new UserCredentialsConfig());
            modelBuilder.ApplyConfiguration(new UserConfig());

            base.OnModelCreating(modelBuilder);
        }
        public DbSet<tblUser> tblUsers { get; set; }
        public DbSet<tblUserCredentials> tblUserCredentials { get; set; }

    }
}
