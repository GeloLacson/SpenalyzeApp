using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Spenalyze.Model
{
    public class ExpenseConfig : IEntityTypeConfiguration<tblExpense>
    {
        public void Configure(EntityTypeBuilder<tblExpense> builder)
        {
            builder.ToTable("tblExpense");

            builder.HasKey(e => e.intExpenseId);

            builder.HasOne(e => e.tblUser)
                .WithMany(u => u.tblExpenses)
                .HasForeignKey(e => e.guiUserId)
                .OnDelete(DeleteBehavior.Cascade);

            builder.HasOne(e => e.tblCutoff)
                .WithMany(c => c.tblExpenses)
                .HasForeignKey(e => e.intCutoffId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne(e => e.tblCategory)
                .WithMany(c => c.tblExpenses)
                .HasForeignKey(e => e.intCategoryId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}