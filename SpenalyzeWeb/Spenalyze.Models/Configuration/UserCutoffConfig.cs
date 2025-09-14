using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class UserCutoffConfig : IEntityTypeConfiguration<tblUserCutoff>
    {
        public void Configure(EntityTypeBuilder<tblUserCutoff> builder)
        {
            builder.ToTable("tblUserCutoff");
            builder.HasOne(uc => uc.tblUser)
                .WithMany(uc => uc.tblUserCutoffs)
                .HasForeignKey(i => i.guiUserId)
                .OnDelete(DeleteBehavior.Cascade);
            builder.HasKey(i => i.intUserCutoffId);
        }
    }
}
