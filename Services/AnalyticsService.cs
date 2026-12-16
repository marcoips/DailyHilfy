using DailyHilfy.Data;
using DailyHilfy.DTOs.Analytics;
using Microsoft.EntityFrameworkCore;

namespace DailyHilfy.Services;

public class AnalyticsService
{
    private readonly DailyHilfyContext _context;

    public AnalyticsService(DailyHilfyContext context)
    {
        _context = context;
    }

    public async Task<AnalyticsResponseDto> GetAnalyticsAsync(
        string period,
        DateOnly startDate,
        DateOnly endDate)
    {
        var entries = await _context.DailyEntries
            .AsNoTracking()
            .Where(entry =>
                entry.Date >= startDate &&
                entry.Date <= endDate)
            .ToListAsync();

        var dailyData = entries
            .GroupBy(entry => entry.Date)
            .Select(group => new DailyAnalyticsDto
            {
                Date = group.Key,

                WorkMinutes = group.Sum(entry => entry.WorkMinutes),

                ExerciseMinutes = group.Sum(entry => entry.ExerciseMinutes),

                Income = group
                    .Where(entry => entry.FinanceType == "Income")
                    .Sum(entry => entry.FinanceAmount ?? 0),

                Expenses = group
                    .Where(entry => entry.FinanceType == "Expense")
                    .Sum(entry => entry.FinanceAmount ?? 0),

                Balance = group.Sum(entry =>
                    entry.FinanceType == "Income"
                        ? entry.FinanceAmount ?? 0
                        : entry.FinanceType == "Expense"
                            ? -(entry.FinanceAmount ?? 0)
                            : 0),

                EntryCount = group.Count()
            })
            .OrderBy(day => day.Date)
            .ToList();

        var totalIncome = dailyData.Sum(day => day.Income);
        var totalExpenses = dailyData.Sum(day => day.Expenses);

        var summary = new AnalyticsSummaryDto
        {
            StartDate = startDate,
            EndDate = endDate,

            TotalWorkMinutes = dailyData.Sum(day => day.WorkMinutes),

            TotalExerciseMinutes = dailyData.Sum(day => day.ExerciseMinutes),

            TotalIncome = totalIncome,

            TotalExpenses = totalExpenses,

            Balance = totalIncome - totalExpenses,

            TotalEntries = entries.Count,

            ActiveDays = dailyData.Count
        };

        return new AnalyticsResponseDto
        {
            Period = period,
            Summary = summary,
            DailyData = dailyData
        };
    }
}
