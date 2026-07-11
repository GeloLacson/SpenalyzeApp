using Microsoft.EntityFrameworkCore;

namespace Spenalyze.Model
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfiguration(new UserCredentialsConfig());
            modelBuilder.ApplyConfiguration(new UserConfig());

            modelBuilder.ApplyConfiguration(new CategoryConfig());
            modelBuilder.ApplyConfiguration(new FinancialPlannerConfig());
            modelBuilder.ApplyConfiguration(new FinancialPlannerDetailConfig());
            modelBuilder.ApplyConfiguration(new CutoffConfig());

            modelBuilder.ApplyConfiguration(new IncomeConfig());
            modelBuilder.ApplyConfiguration(new IncomeAllocationConfig());
            modelBuilder.ApplyConfiguration(new ExpenseConfig());

            base.OnModelCreating(modelBuilder);
        }

        public DbSet<tblUser> tblUsers { get; set; }

        public DbSet<tblUserCredentials> tblUserCredentials { get; set; }

        public DbSet<tblCategory> tblCategories { get; set; }

        public DbSet<tblFinancialPlanner> tblFinancialPlanners { get; set; }

        public DbSet<tblFinancialPlannerDetail> tblFinancialPlannerDetails { get; set; }

        public DbSet<tblCutoff> tblCutoffs { get; set; }

        public DbSet<tblIncome> tblIncomes { get; set; }

        public DbSet<tblIncomeAllocation> tblIncomeAllocations { get; set; }

        public DbSet<tblExpense> tblExpenses { get; set; }
    }
}