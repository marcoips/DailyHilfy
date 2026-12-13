import type { DailyDashboardSummary } from "../../types/DailyEntry";

interface OverviewCardsProps {
    loading: boolean;
    error: string | null;
    summary: DailyDashboardSummary | null;
}

export default function OverviewCards({
    loading,
    error,
    summary,
}: OverviewCardsProps) {
    return (
        <section className="overview-grid">
            {loading ? (
                <p>Loading dashboard data...</p>
            ) : error ? (
                <p>{error}</p>
            ) : summary ? (
                <>
                    <div className="overview-card">
                        <span>Productivity</span>
                        <h3>
                            {Math.floor(summary.workMinutes / 60)}h{" "}
                            {summary.workMinutes % 60}m
                        </h3>
                        <small>Total work time today</small>
                    </div>

                    <div className="overview-card">
                        <span>Exercise</span>
                        <h3>{summary.exerciseMinutes} min</h3>
                        <small>Physical activity today</small>
                    </div>

                    <div className="overview-card">
                        <span>Expenses</span>
                        <h3>€{summary.totalExpenses.toFixed(2)}</h3>
                        <small>Total expenses today</small>
                    </div>

                    <div className="overview-card">
                        <span>Daily Entries</span>
                        <h3>{summary.entryCount}</h3>
                        <small>Records created today</small>
                    </div>
                </>
            ) : null}
        </section>
    );
}