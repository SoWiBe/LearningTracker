using Microsoft.EntityFrameworkCore;
using LearningTracker.Common.Models;

namespace LearningTracker.Infrastructure;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }
    public DbSet<Topic> Topics => Set<Topic>();
    public DbSet<TimeEntry> TimeEntries => Set<TimeEntry>();
}