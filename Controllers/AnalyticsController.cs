
using DailyHilfy.Data;
using DailyHilfy.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DailyHilfy.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnalyticsController : ControllerBase
{
    private readonly AnalyticsService _analyticsService;
    private readonly DailyHilfyContext _context;

    public AnalyticsController(
        AnalyticsService analyticsService,
        DailyHilfyContext context)
    {
        _analyticsService = analyticsService;
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetAnalytics(
        [FromQuery] string period = "Last7Days")
    {
        var today = DateOnly.FromDateTime(DateTime.Today);

        DateOnly startDate;
        DateOnly endDate = today;

        switch (period.ToLowerInvariant())
        {
            case "today":
                startDate = today;
                break;

            case "last7days":
                startDate = today.AddDays(-6);
                break;

            case "last30days":
                startDate = today.AddDays(-29);
                break;

            case "alltime":
                var dateRange = await _context.DailyEntries
                    .AsNoTracking()
                    .Select(entry => entry.Date)
                    .ToListAsync();

                startDate = dateRange.Count > 0
                    ? dateRange.Min()
                    : today;

                endDate = dateRange.Count > 0
                    ? dateRange.Max()
                    : today;
                break;

            default:
                return BadRequest(
                    "Invalid period. Use Today, Last7Days, Last30Days or AllTime.");
        }

        var result = await _analyticsService.GetAnalyticsAsync(
            period,
            startDate,
            endDate);

        return Ok(result);
    }
}
