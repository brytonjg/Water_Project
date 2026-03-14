using Microsoft.EntityFrameworkCore;

namespace Water_Project.API.Data;

public class WaterDbContext : DbContext
{
    public WaterDbContext(DbContextOptions<WaterDbContext> options):base(options)
    {
        
    }
    
    public DbSet<Project> Projects { get; set; } //Table Name
}
