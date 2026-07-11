using Spenalyze.Model;
using System.Text.Json;

namespace SpenalyzeWeb.Helpers
{
    public class ExceptionMiddleware
    {
        private readonly RequestDelegate _next;

        public ExceptionMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        public async Task Invoke(HttpContext context)
        {
            try
            {
                await _next(context);
            }
            catch (Exception ex)
            {
                await Handle(context, ex);
            }
        }

        private static async Task Handle(HttpContext context, Exception ex)
        {
            int status = ex switch
            {
                UnauthorizedAccessException => StatusCodes.Status401Unauthorized,
                KeyNotFoundException => StatusCodes.Status404NotFound,
                ArgumentException => StatusCodes.Status400BadRequest,
                InvalidOperationException => StatusCodes.Status409Conflict,
                _ => StatusCodes.Status500InternalServerError
            };

            context.Response.ContentType = "application/json";
            context.Response.StatusCode = status;

            var response = new APIResponseModel<object>
            {
                StatusCode = status,
                Success = false,
                Message = ex.Message,
                Errors = status == 500 ? ex.StackTrace : null,
                Timestamp = DateTime.UtcNow.ToString("o")
            };

            await context.Response.WriteAsync(
                JsonSerializer.Serialize(response));
        }
    }
}