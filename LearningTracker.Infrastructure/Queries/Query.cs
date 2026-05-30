using LearningTracker.Common.Models;
using Microsoft.EntityFrameworkCore;

namespace LearningTracker.Infrastructure.Queries;

public class Query
{
    public async Task<List<Topic>> GetTopicsAsync([Service] AppDbContext db, CancellationToken cancellationToken)
        => await db.Topics.Include(t => t.TimeEntries).ToListAsync(cancellationToken);
}