
import { useEffect, useState } from "react";
import { getDailyEntries } from "../../services/api";
import type { DailyEntry } from "../../types/DailyEntry";

export default function DashboardOverview() {
    const [entries, setEntries] = useState<DailyEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadEntries() {
            try {
                const data = await getDailyEntries();
                setEntries(data);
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
                    Wednesday, December 9
                </div>
            </header>

            <section className="welcome-section">
                <div>
                    <h2>Welcome back!</h2>
                    <p>
                        Here's an overview of your daily activities.
                    </p>
                </div>
            </section>

            <section className="overview-grid">
                {loading ? (
                    <p>Loading dashboard data...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : (
                    <p>Successfully loaded {entries.length} daily entries.</p>
                )}
            </section>
        </div>
    );
}
