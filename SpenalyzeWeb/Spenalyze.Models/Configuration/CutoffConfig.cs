using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class CutoffConfig : IEntityTypeConfiguration<tblCutoff>
    {
        public void Configure(EntityTypeBuilder<tblCutoff> builder)
        {
            builder.ToTable("tblCutoff");

            builder.HasKey(c => c.intCutoffId);

            builder.HasOne(c => c.tblFinancialPlanner)
                .WithMany(p => p.tblCutoffs)
                .HasForeignKey(c => c.intFinancialPlannerId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}