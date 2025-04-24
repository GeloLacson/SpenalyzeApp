using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class UserConfig : IEntityTypeConfiguration<tblUser>
    {
        public void Configure(EntityTypeBuilder<tblUser> builder)
        {
            builder.ToTable("tblUser");
            builder.HasKey(u=>u.guiUserId);
        }
    }
}
