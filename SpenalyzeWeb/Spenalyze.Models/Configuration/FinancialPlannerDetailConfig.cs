using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class FinancialPlannerDetailConfig : IEntityTypeConfiguration<tblFinancialPlannerDetail>
    {
        public void Configure(EntityTypeBuilder<tblFinancialPlannerDetail> builder)
        {
            builder.ToTable("tblFinancialPlannerDetail");

            builder.HasKey(d => d.intFinancialPlannerDetailId);

            builder.HasOne(d => d.tblFinancialPlanner)
                .WithMany(p => p.tblFinancialPlannerDetails)
                .HasForeignKey(d => d.intFinancialPlannerId)
                .OnDelete(DeleteBehavior.Cascade);

            builder.HasOne(d => d.tblCategory)
                .WithMany(c => c.tblFinancialPlannerDetails)
                .HasForeignKey(d => d.intCategoryId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}