using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace NetApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HelloController : ControllerBase
    {
        [HttpGet]
        public IActionResult Get() => Ok("Hello from .NET API");
    }
}
