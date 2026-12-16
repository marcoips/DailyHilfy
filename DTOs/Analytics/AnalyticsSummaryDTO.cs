
namespace DailyHilfy.DTOs.Analytics;

public class AnalyticsSummaryDto
{
    public DateOnly StartDate { get; set; }

    public DateOnly EndDate { get; set; }

    public int TotalWorkMinutes { get; set; }

    public int TotalExerciseMinutes { get; set; }

    public decimal TotalIncome { get; set; }

    public decimal TotalExpenses { get; set; }

    public decimal Balance { get; set; }

    public int TotalEntries { get; set; }

    public int ActiveDays { get; set; }
}
