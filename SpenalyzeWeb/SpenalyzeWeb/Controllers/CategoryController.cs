using Microsoft.AspNetCore.Mvc;
using Spenalyze.BusinessLayer;
using Spenalyze.Model;

namespace SpenalyzeWeb.Controllers
{
    [Route("api/category")]
    public class CategoryController : BaseController
    {
        private readonly ICategoryBl _categoryBl;

        public CategoryController(ICategoryBl categoryBl)
        {
            _categoryBl = categoryBl;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var categories = await _categoryBl.GetByUserAsync(CurrentUserId);

            return Success(categories);
        }

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] CategoryDto dto)
        {
            var category = await _categoryBl.SaveAsync(CurrentUserId, dto);

            return Created(category, "Category created successfully.");
        }

        [HttpPut("{categoryId:int}")]
        public async Task<IActionResult> Put(int categoryId, [FromBody] CategoryDto dto)
        {
            dto.intCategoryId = categoryId;

            var category = await _categoryBl.UpdateAsync(CurrentUserId, dto);

            return Success(category, "Category updated successfully.");
        }

        [HttpDelete("{categoryId:int}")]
        public async Task<IActionResult> Delete(int categoryId)
        {
            await _categoryBl.DeleteAsync(CurrentUserId, categoryId);

            return NoContentResult("Category deleted successfully.");
        }
    }
}