
import {
    LayoutDashboard,
    BriefcaseBusiness,
    Activity,
    Wallet,
    Target,
    Gamepad2,
    ChartNoAxesCombined,
    Settings,
    CircleUserRound,
} from "lucide-react";

const navigation = [
    { title: "Overview", icon: LayoutDashboard },
    { title: "Productivity", icon: BriefcaseBusiness },
    { title: "Health & Fitness", icon: Activity },
    { title: "Finance", icon: Wallet },
    { title: "Goals & Habits", icon: Target },
];

const futureModules = [
    { title: "Gaming", icon: Gamepad2 },
    { title: "Analytics", icon: ChartNoAxesCombined },
];

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon">D</div>
                <span>DailyHilfy</span>
            </div>

            <div className="sidebar-section">
                <span className="sidebar-label">MAIN MENU</span>

                {navigation.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.title}
                            className={`nav-item ${index === 0 ? "active" : ""}`}
                        >
                            <Icon size={19} />
                            <span>{item.title}</span>
                        </button>
                    );
                })}
            </div>

            <div className="sidebar-section">
                <span className="sidebar-label">EXPLORE</span>

                {futureModules.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button key={item.title} className="nav-item">
                            <Icon size={19} />
                            <span>{item.title}</span>
                            <span className="coming-soon">Soon</span>
                        </button>
                    );
                })}
            </div>

            <div className="sidebar-bottom">
                <button className="nav-item">
                    <Settings size={19} />
                    <span>Settings</span>
                </button>

                <div className="sidebar-profile">
                    <CircleUserRound size={35} />
                    <div>
                        <strong>My Profile</strong>
                        <small>Personal Account</small>
                    </div>
                </div>
            </div>
        </aside>
    );
}
