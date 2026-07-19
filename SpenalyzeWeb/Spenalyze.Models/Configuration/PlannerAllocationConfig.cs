using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class PlannerAllocationConfig : IEntityTypeConfiguration<tblPlannerAllocation>
    {
        public void Configure(EntityTypeBuilder<tblPlannerAllocation> builder)
        {
            builder.ToTable("tblPlannerAllocation");

            builder.HasKey(x => x.intPlannerAllocationId);

            builder.HasOne(x => x.tblFinancialPlanner)
                .WithMany(x => x.tblPlannerAllocations)
                .HasForeignKey(x => x.intFinancialPlannerId)
                .OnDelete(DeleteBehavior.Cascade);

            builder.HasOne(x => x.tblCategory)
                .WithMany(x => x.tblPlannerAllocations)
                .HasForeignKey(x => x.intCategoryId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}