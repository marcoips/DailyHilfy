
import { useEffect, useState } from "react";
import { getDailyEntries } from "../../services/api";
import type { DailyEntry } from "../../types/DailyEntry";
import { getTodaySummary } from "../../services/api";
import type { DailyDashboardSummary } from "../../types/DailyEntry";

export default function DashboardOverview() {
    const [entries, setEntries] = useState<DailyEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [summary, setSummary] = useState<DailyDashboardSummary | null>(null);
    const [isAddEntryOpen, setIsAddEntryOpen] = useState(false);

    useEffect(() => {
        async function loadEntries() {
            try {
                const data = await getDailyEntries();
                setEntries(data);
                const summaryData = await getTodaySummary();
                setSummary(summaryData);
            } catch (error) {
                setError("Could not load daily entries.");
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        loadEntries();
    }, []);

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <div>
                    <p className="eyebrow">PERSONAL ANALYTICS</p>
                    <h1>Overview</h1>
                    <p className="subtitle">
                        Your personal life, all in one place.
                    </p>
                </div>

                <div className="header-date">
                    {new Date().toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                    })}
                </div>
            </header>

            <section className="welcome-section">
                <div>
                    <h2>Welcome back!</h2>
                    <p>
                        Here's an overview of your daily activities.
                    </p>
                </div>
                <button
                    className="add-entry-button"
                    onClick={() => setIsAddEntryOpen(true)}
                >
                    + Add Daily Entry
                </button>
            </section>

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
                                {Math.floor(summary.workMinutes / 60)}h {summary.workMinutes % 60}m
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

                        {isAddEntryOpen && (
                            <div className="modal-overlay">
                                <div className="modal-content">
                                <div className="modal-header">
                                    <h2>Add Daily Entry</h2>

                                        <button
                                            onClick={() => setIsAddEntryOpen(false)}
                                            aria-label="Close modal"
                                        >
                                        ×
                                        </button>
                                </div>

                                    <p>Daily entry form coming next.</p>
                                </div>
                            </div>
                                )}
                    </>
                ) : null}
            </section>
        </div>
    );
}
