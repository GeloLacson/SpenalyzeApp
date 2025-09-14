using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class IncomeAllocationConfig : IEntityTypeConfiguration<tblIncomeAllocation>
    {
        public void Configure(EntityTypeBuilder<tblIncomeAllocation> builder)
        {
            builder.ToTable("tblIncomeAllocation");
            builder.HasOne(i => i.tblIncome)
                .WithMany(i => i.tblIncomeAllocations)
                .HasForeignKey(i => i.guiUserId)
                .HasForeignKey(i=>i.intIncomeId)
                .OnDelete(DeleteBehavior.Cascade);
            builder.HasKey(i => i.intIncomeAllocationId);
        }
    }
}
