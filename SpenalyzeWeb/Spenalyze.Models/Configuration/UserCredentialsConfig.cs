using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model.Configuration
{
    public class UserCredentialsConfig : IEntityTypeConfiguration<tblUserCredentials>
    {
        public void Configure(EntityTypeBuilder<tblUserCredentials> builder)
        {
            builder.ToTable("tblUserCredentials");
            builder.HasOne(uc => uc.tblUser)
                .WithOne(u=>u.tblUserCredentials)
                .HasForeignKey<tblUserCredentials>(uc=>uc.guiUserId)
                .OnDelete(DeleteBehavior.Cascade);
            builder.HasIndex(uc => uc.guiUserId).IsUnique();
            builder.HasKey(uc => uc.intId);
        }
    }
}
