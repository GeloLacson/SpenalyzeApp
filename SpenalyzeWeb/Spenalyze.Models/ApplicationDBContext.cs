using Microsoft.EntityFrameworkCore;
using Spenalyze.Model;

namespace Spenalyze.Model
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfiguration(new UserCredentialsConfig());
            modelBuilder.ApplyConfiguration(new UserConfig());
            modelBuilder.ApplyConfiguration(new IncomeConfig());
            modelBuilder.ApplyConfiguration(new UserCutoffConfig());
            modelBuilder.ApplyConfiguration(new IncomeAllocationConfig());

            base.OnModelCreating(modelBuilder);
        }
        public DbSet<tblUser> tblUsers { get; set; }
        public DbSet<tblUserCredentials> tblUserCredentials { get; set; }
        public DbSet<tblIncome> tblIncomes { get; set; }
        public DbSet<tblUserCutoff> tblUserCutOffs { get; set; }
        public DbSet<tblIncomeAllocation> tblIncomeAllocations { get; set; }

    }
}
