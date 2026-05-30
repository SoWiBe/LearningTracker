using LearningTracker.Common.Core;

namespace LearningTracker.Common.Models;

public class TimeEntry : BaseModel
{
    public int TopicId { get; set; }
    public int Minutes { get; set; }
    public DateTime LoggedAt { get; set; } = DateTime.UtcNow;
}