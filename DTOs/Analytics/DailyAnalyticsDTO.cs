
namespace DailyHilfy.DTOs.Analytics;

public class DailyAnalyticsDto
{
    public DateOnly Date { get; set; }

    public int WorkMinutes { get; set; }

    public int ExerciseMinutes { get; set; }

    public decimal Income { get; set; }

    public decimal Expenses { get; set; }

    public decimal Balance { get; set; }

    public int EntryCount { get; set; }
}
