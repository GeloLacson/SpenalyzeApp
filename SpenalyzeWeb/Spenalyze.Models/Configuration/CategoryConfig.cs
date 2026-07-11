using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class CategoryConfig : IEntityTypeConfiguration<tblCategory>
    {
        public void Configure(EntityTypeBuilder<tblCategory> builder)
        {
            builder.ToTable("tblCategory");

            builder.HasKey(c => c.intCategoryId);

            builder.HasOne(c => c.tblUser)
                .WithMany(u => u.tblCategories)
                .HasForeignKey(c => c.guiUserId)
                .OnDelete(DeleteBehavior.NoAction);
        }
    }
}