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
        public IActionResult GetProjects(int pageHowMany = 10, int pageNum = 1)
        {
            var something = _waterContext.Projects.Skip((pageNum - 1)*pageHowMany).Take(pageHowMany).ToList();
            var totalNumProjects = _waterContext.Projects.Count();

            var result = (new
            {
                Project = something,
                TotalNumProjects = totalNumProjects
            });
            
            return Ok(result); 
        }
        
        [HttpGet("FunctionalProjects")]
        public IEnumerable<Project> GetFunctionalProjects()
        {
            return _waterContext.Projects.Where(p => p.ProjectFunctionalityStatus == "Functional").ToList();
        }
    }
    
    
}