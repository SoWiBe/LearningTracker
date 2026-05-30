using LearningTracker.Common.Models;

namespace LearningTracker.Infrastructure.Mutations;

public class Mutation
{
    public async Task<Topic> AddTopicAsync(string name, [Service] AppDbContext db, CancellationToken cancellationToken)
    {
        var topic = new Topic { Name = name };
        
        db.Topics.Add(topic);
        await db.SaveChangesAsync(cancellationToken);

        return topic;
    }

    public async Task<TimeEntry> LogTimeAsync(int topicId, int minutes, [Service] AppDbContext db, CancellationToken cancellationToken)
    {
        var entry = new TimeEntry { TopicId = topicId, Minutes = minutes };
        
        db.TimeEntries.Add(entry);
        await db.SaveChangesAsync(cancellationToken);

        return entry;
    }
}