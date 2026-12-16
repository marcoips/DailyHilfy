
import { NavLink } from "react-router-dom";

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
    { title: "Overview", icon: LayoutDashboard, path: "/" },
    { title: "Productivity", icon: BriefcaseBusiness, path: "/productivity" },
    { title: "Health & Fitness", icon: Activity, path: "/health" },
    { title: "Finance", icon: Wallet, path: "/finance" },
    { title: "Goals & Habits", icon: Target, path: "/goals" },
];

const futureModules = [
    { title: "Gaming", icon: Gamepad2 },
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

                {navigation.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.title}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                `nav-item ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon size={19} />
                            <span>{item.title}</span>
                        </NavLink>
                    );
                })}
            </div>

            <div className="sidebar-section">
                <span className="sidebar-label">EXPLORE</span>

                <NavLink
                    to="/analytics"
                    className={({ isActive }) =>
                        `nav-item ${isActive ? "active" : ""}`
                    }
                >
                    <ChartNoAxesCombined size={19} />
                    <span>Analytics</span>
                </NavLink>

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
