using Spenalyze.Model;

namespace Spenalyze.BusinessLayer
{
    public class CategoryBl : ICategoryBl
    {
        private readonly ICategoryRepository _categoryRepository;

        public CategoryBl(ICategoryRepository categoryRepository)
        {
            _categoryRepository = categoryRepository;
        }

        public async Task<List<CategoryDto>> GetByUserAsync(Guid guiUserId)
        {
            return await _categoryRepository.GetByUserAsync(guiUserId);
        }

        public async Task<CategoryDto> SaveAsync(Guid guiUserId, CategoryDto dto)
        {
            var category = new tblCategory
            {
                guiUserId = guiUserId,
                strCategoryName = dto.strCategoryName,
                strIcon = dto.strIcon,
                strColor = dto.strColor,
                dtmCreatedDate = DateTime.Now
            };

            await _categoryRepository.AddAsync(category);
            await _categoryRepository.SaveAsync();

            dto.intCategoryId = category.intCategoryId;

            return dto;
        }

        public async Task<CategoryDto> UpdateAsync(Guid guiUserId, CategoryDto dto)
        {
            var category = await _categoryRepository.GetByIdAsync(guiUserId, dto.intCategoryId!.Value);

            if (category == null)
                throw new KeyNotFoundException("Category not found.");

            await _categoryRepository.UpdateAsync(dto);
            await _categoryRepository.SaveAsync();

            return dto;
        }

        public async Task DeleteAsync(Guid guiUserId, int intCategoryId)
        {
            await _categoryRepository.DeleteAsync(guiUserId, intCategoryId);
            await _categoryRepository.SaveAsync();
        }
    }
}