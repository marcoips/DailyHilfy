
import "../../styles/analytics.css";
import { useEffect, useState } from "react";
import {
    Activity,
    BriefcaseBusiness,
    TrendingDown,
    TrendingUp,
    Wallet,
} from "lucide-react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import { getAnalytics } from "../../services/api";
import type { AnalyticsResponse } from "../../types/DailyEntry";

type AnalyticsPeriod =
    | "Today"
    | "Last7Days"
    | "Last30Days"
    | "AllTime";

function formatMinutes(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
}

function formatDate(date: string): string {
    return new Date(`${date}T00:00:00`).toLocaleDateString();
}

export default function AnalyticsOverview() {
    const [period, setPeriod] = useState<AnalyticsPeriod>("Last7Days");
    const [analytics, setAnalytics] = useState<AnalyticsResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function loadAnalytics() {
            try {
                setLoading(true);
                setError(null);

                const data = await getAnalytics(period);

                if (!cancelled) {
                    setAnalytics(data);
                }
            } catch {
                if (!cancelled) {
                    setError("Could not load analytics.");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadAnalytics();

        return () => {
            cancelled = true;
        };
    }, [period]);

    if (loading && !analytics) {
        return <div className="analytics-message">Loading analytics...</div>;
    }

    if (error && !analytics) {
        return <div className="analytics-error">{error}</div>;
    }

    if (!analytics) {
        return null;
    }

    const { summary, dailyData } = analytics;

    return (
        <section className="analytics-overview">
            <div className="analytics-header">
                <div>
                    <h2>Analytics</h2>
                    <p>Understand your progress over time.</p>
                </div>

                <select
                    value={period}
                    onChange={(event) =>
                        setPeriod(event.target.value as AnalyticsPeriod)
                    }
                >
                    <option value="Today">Today</option>
                    <option value="Last7Days">Last 7 Days</option>
                    <option value="Last30Days">Last 30 Days</option>
                    <option value="AllTime">All Time</option>
                </select>
            </div>

            {error && (
                <div className="analytics-error">{error}</div>
            )}

            <div className="analytics-summary-grid">
                <div className="analytics-card">
                    <div className="analytics-card-icon">
                        <BriefcaseBusiness />
                    </div>
                    <span>Total Work</span>
                    <strong>{formatMinutes(summary.totalWorkMinutes)}</strong>
                </div>

                <div className="analytics-card">
                    <div className="analytics-card-icon">
                        <Activity />
                    </div>
                    <span>Total Exercise</span>
                    <strong>{formatMinutes(summary.totalExerciseMinutes)}</strong>
                </div>

                <div className="analytics-card">
                    <div className="analytics-card-icon">
                        <TrendingUp />
                    </div>
                    <span>Total Income</span>
                    <strong>{summary.totalIncome.toFixed(2)}</strong>
                </div>

                <div className="analytics-card">
                    <div className="analytics-card-icon">
                        <TrendingDown />
                    </div>
                    <span>Total Expenses</span>
                    <strong>{summary.totalExpenses.toFixed(2)}</strong>
                </div>

                <div className="analytics-card">
                    <div className="analytics-card-icon">
                        <Wallet />
                    </div>
                    <span>Balance</span>
                    <strong>{summary.balance.toFixed(2)}</strong>
                </div>
            </div>

            <div className="analytics-chart-card">
                <div className="analytics-chart-header">
                    <div>
                        <h3>Daily Activity</h3>
                        <p>Work and exercise time</p>
                    </div>
                </div>

                <div className="analytics-chart">
                    {dailyData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dailyData}>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="#334155"
                                />
                                <XAxis
                                    dataKey="date"
                                    tickFormatter={formatDate}
                                    stroke="#94A3B8"
                                />
                                <YAxis stroke="#94A3B8" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#111827",
                                        border: "1px solid #334155",
                                        borderRadius: "8px",
                                        color: "#F8FAFC",
                                    }}
                                    labelFormatter={(value) =>
                                        formatDate(String(value))
                                    }
                                />
                                <Legend />
                                <Bar
                                    dataKey="workMinutes"
                                    name="Work (minutes)"
                                    fill="#60A5FA"
                                    radius={[4, 4, 0, 0]}
                                />
                                <Bar
                                    dataKey="exerciseMinutes"
                                    name="Exercise (minutes)"
                                    fill="#2563EB"
                                    radius={[4, 4, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="analytics-empty">
                            No activity recorded for this period.
                        </div>
                    )}
                </div>
            </div>

            <div className="analytics-extra-stats">
                <div>
                    <span>Total Entries</span>
                    <strong>{summary.totalEntries}</strong>
                </div>

                <div>
                    <span>Active Days</span>
                    <strong>{summary.activeDays}</strong>
                </div>
            </div>
        </section>
    );
}
