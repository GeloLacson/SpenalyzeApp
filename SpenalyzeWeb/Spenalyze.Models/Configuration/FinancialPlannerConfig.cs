using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class FinancialPlannerConfig : IEntityTypeConfiguration<tblFinancialPlanner>
    {
        public void Configure(EntityTypeBuilder<tblFinancialPlanner> builder)
        {
            builder.ToTable("tblFinancialPlanner");

            builder.HasKey(p => p.intFinancialPlannerId);

            builder.HasOne(p => p.tblUser)
                .WithMany(u => u.tblFinancialPlanners)
                .HasForeignKey(p => p.guiUserId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}