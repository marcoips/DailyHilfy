
namespace DailyHilfy.DTOs;

public class DailyDashboardSummaryDto
{
    public DateOnly Date { get; set; }

    public int WorkMinutes { get; set; }

    public int ExerciseMinutes { get; set; }

    public decimal TotalExpenses { get; set; }

    public int EntryCount { get; set; }
}
