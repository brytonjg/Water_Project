using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Water_Project.API.Data;

namespace Water_Project.API.Controllers
{
    [Route("[Controller]")]
    [ApiController]
    public class WaterController : ControllerBase
    {
        private WaterDbContext _waterContext;

        public WaterController(WaterDbContext temp) => _waterContext = temp;

        [HttpGet("AllProjects")]
        public IEnumerable<Project> GetProjects()
        {
            var something = _waterContext.Projects.ToList();
            return something;
        }
        
        [HttpGet("FunctionalProjects")]
        public IEnumerable<Project> GetFunctionalProjects()
        {
            return _waterContext.Projects.Where(p => p.ProjectFunctionalityStatus == "Functional").ToList();
        }
    }
    
    
}