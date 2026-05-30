namespace LearningTracker.Common.Models;

public class Topic
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public List<TimeEntry> TimeEntries { get; set; } = [];
}