using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class IncomeConfig : IEntityTypeConfiguration<tblIncome>
    {
        public void Configure(EntityTypeBuilder<tblIncome> builder)
        {
            builder.ToTable("tblIncome");   
            builder.HasOne(i => i.tblUser)
                .WithMany(i => i.tblIncomes)
                .HasForeignKey(i => i.guiUserId)
                .OnDelete(DeleteBehavior.Cascade);
            builder.HasIndex(i => i.guiUserId).IsUnique();
            builder.HasKey(i=>i.intIncomeId);
        }
    }
}
