using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class IncomeConfig : IEntityTypeConfiguration<tblIncome>
    {
        public void Configure(EntityTypeBuilder<tblIncome> builder)
        {
            builder.ToTable("tblIncome");

            builder.HasKey(i => i.intIncomeId);

            builder.HasOne(i => i.tblUser)
                .WithMany(u => u.tblIncomes)
                .HasForeignKey(i => i.guiUserId)
                .OnDelete(DeleteBehavior.Cascade);

            builder.HasOne(i => i.tblCutoff)
                .WithMany(c => c.tblIncomes)
                .HasForeignKey(i => i.intCutoffId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}