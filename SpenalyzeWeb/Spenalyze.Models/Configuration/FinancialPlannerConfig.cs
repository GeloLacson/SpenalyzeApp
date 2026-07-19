using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class FinancialPlannerConfig : IEntityTypeConfiguration<tblFinancialPlanner>
    {
        public void Configure(EntityTypeBuilder<tblFinancialPlanner> builder)
        {
            builder.ToTable("tblFinancialPlanner");

            builder.HasKey(x => x.intFinancialPlannerId);

            builder.HasOne(x => x.tblUser)
                .WithMany(x => x.tblFinancialPlanners)
                .HasForeignKey(x => x.guiUserId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}