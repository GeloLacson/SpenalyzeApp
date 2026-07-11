using Microsoft.EntityFrameworkCore;

namespace Spenalyze.Model
{
    public class CategoryRepository : ICategoryRepository
    {
        private readonly ApplicationDbContext _context;

        public CategoryRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<CategoryDto>> GetByUserAsync(Guid guiUserId)
        {
            return await _context.tblCategories
                .AsNoTracking()
                .Where(c => c.guiUserId == guiUserId)
                .OrderBy(c => c.strCategoryName)
                .Select(c => new CategoryDto
                {
                    intCategoryId = c.intCategoryId,
                    strCategoryName = c.strCategoryName,
                    strIcon = c.strIcon,
                    strColor = c.strColor
                })
                .ToListAsync();
        }

        public async Task<tblCategory?> GetByIdAsync(Guid guiUserId, int intCategoryId)
        {
            return await _context.tblCategories
                .FirstOrDefaultAsync(c =>
                    c.guiUserId == guiUserId &&
                    c.intCategoryId == intCategoryId);
        }

        public async Task AddAsync(tblCategory category)
        {
            await _context.tblCategories.AddAsync(category);
        }

        public async Task UpdateAsync(CategoryDto dto)
        {
            var category = await _context.tblCategories
                .FirstOrDefaultAsync(c => c.intCategoryId == dto.intCategoryId);

            if (category == null)
                throw new KeyNotFoundException("Category not found.");

            category.strCategoryName = dto.strCategoryName;
            category.strIcon = dto.strIcon;
            category.strColor = dto.strColor;
        }

        public async Task DeleteAsync(Guid guiUserId, int intCategoryId)
        {
            var category = await _context.tblCategories
                .FirstOrDefaultAsync(c =>
                    c.guiUserId == guiUserId &&
                    c.intCategoryId == intCategoryId);

            if (category == null)
                throw new KeyNotFoundException("Category not found.");

            _context.tblCategories.Remove(category);
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}