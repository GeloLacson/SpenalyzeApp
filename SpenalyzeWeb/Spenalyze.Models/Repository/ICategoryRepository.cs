namespace Spenalyze.Model
{
    public interface ICategoryRepository
    {
        Task<List<CategoryDto>> GetByUserAsync(Guid guiUserId);

        Task<tblCategory?> GetByIdAsync(Guid guiUserId, int intCategoryId);

        Task AddAsync(tblCategory category);

        Task UpdateAsync(CategoryDto dto);

        Task DeleteAsync(Guid guiUserId, int intCategoryId);

        Task SaveAsync();
    }
}