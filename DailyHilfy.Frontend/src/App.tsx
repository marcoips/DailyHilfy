import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";
import DashboardOverview from "./components/dashboard/DashboardOverview";
import Analytics from "./pages/Analytics";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <MainLayout>
                <Routes>
                    <Route path="/" element={<DashboardOverview />} />
                    <Route path="/analytics" element={<Analytics />} />
                </Routes>
            </MainLayout>
        </BrowserRouter>
    );
}

export default App;
