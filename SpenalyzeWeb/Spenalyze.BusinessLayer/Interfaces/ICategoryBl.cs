namespace Spenalyze.BusinessLayer
{
    public interface ICategoryBl
    {
        Task<List<CategoryDto>> GetByUserAsync(Guid guiUserId);

        Task<CategoryDto> SaveAsync(Guid guiUserId, CategoryDto dto);

        Task<CategoryDto> UpdateAsync(Guid guiUserId, CategoryDto dto);

        Task DeleteAsync(Guid guiUserId, int intCategoryId);
    }
}