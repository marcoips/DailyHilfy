
export default function DashboardOverview() {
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
                <div className="overview-card">
                    <span>Productivity</span>
                    <h2>0h 00m</h2>
                    <small>Work & Study</small>
                </div>

                <div className="overview-card">
                    <span>Exercise</span>
                    <h2>0 min</h2>
                    <small>Physical activity</small>
                </div>

                <div className="overview-card">
                    <span>Expenses</span>
                    <h2>€0.00</h2>
                    <small>Today's spending</small>
                </div>

                <div className="overview-card">
                    <span>Habits</span>
                    <h2>0 / 0</h2>
                    <small>Completed today</small>
                </div>
            </section>
        </div>
    );
}
