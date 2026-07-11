using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class IncomeAllocationConfig : IEntityTypeConfiguration<tblIncomeAllocation>
    {
        public void Configure(EntityTypeBuilder<tblIncomeAllocation> builder)
        {
            builder.ToTable("tblIncomeAllocation");

            builder.HasKey(i => i.intIncomeAllocationId);

            builder.HasOne(i => i.tblIncome)
                .WithMany(i => i.tblIncomeAllocations)
                .HasForeignKey(i => i.intIncomeId)
                .OnDelete(DeleteBehavior.Cascade);

            builder.HasOne(i => i.tblCutoff)
                .WithMany(c => c.tblIncomeAllocations)
                .HasForeignKey(i => i.intCutoffId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne(i => i.tblCategory)
                .WithMany(c => c.tblIncomeAllocations)
                .HasForeignKey(i => i.intCategoryId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}