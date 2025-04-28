
namespace Spenalyze.Model
{
    public class APIResponseModel<T>
    {
        public int StatusCode { get; set; }
        public bool Success { get; set; }
        public string Message { get; set; }
        public T Data { get; set; }
        public List<string> Errors { get; set; }
        public string Timestamp { get; set; }
    }
}
