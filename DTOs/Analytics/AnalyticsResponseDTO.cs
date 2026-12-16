
namespace DailyHilfy.DTOs.Analytics;

public class AnalyticsResponseDto
{
    public string Period { get; set; } = string.Empty;

    public AnalyticsSummaryDto Summary { get; set; } = new();

    public List<DailyAnalyticsDto> DailyData { get; set; } = new();
}
