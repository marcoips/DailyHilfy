import { useEffect, useState } from "react";
import {
    getDailyEntries,
    getTodaySummary,
    createDailyEntry,
} from "../../services/api";
import type {
    DailyEntry,
    DailyDashboardSummary,
    CreateDailyEntry,
} from "../../types/DailyEntry";
import OverviewCards from "./OverviewCards";
import DailyEntriesHistory from "./DailyEntriesHistory";
import AddDailyEntryModal from "./AddDailyEntryModal";

const createEmptyForm = (): CreateDailyEntry => ({
    date: new Date().toLocaleDateString("en-CA"),
    workMinutes: 0,
    workDescription: "",
    exerciseMinutes: 0,
    exerciseDescription: "",
    financeAmount: null,
    financeType: "",
    financeDescription: "",
    notes: "",
});

export default function DashboardOverview() {
    const [entries, setEntries] = useState<DailyEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [summary, setSummary] = useState<DailyDashboardSummary | null>(null);

    const [isAddEntryOpen, setIsAddEntryOpen] = useState(false);
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);

    const [formData, setFormData] = useState<CreateDailyEntry>(createEmptyForm);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);

    useEffect(() => {
        async function loadDashboard() {
            try {
                const [entriesData, summaryData] = await Promise.all([
                    getDailyEntries(),
                    getTodaySummary(),
                ]);

                setEntries(entriesData);
                setSummary(summaryData);
            } catch (loadError) {
                setError("Could not load daily entries.");
                console.error(loadError);
            } finally {
                setLoading(false);
            }
        }

        void loadDashboard();
    }, []);

    function handleInputChange(
        field: keyof CreateDailyEntry,
        value: string | number | null
    ) {
        setFormData((previous) => ({
            ...previous,
            [field]: value,
        }));
    }

    function openAddEntryModal() {
        setFormData(createEmptyForm());
        setSaveError(null);
        setIsAddEntryOpen(true);
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setSaving(true);
        setSaveError(null);

        try {
            const newEntry: CreateDailyEntry = {
                ...formData,
                workDescription: formData.workDescription?.trim() || null,
                exerciseDescription: formData.exerciseDescription?.trim() || null,
                financeDescription: formData.financeDescription?.trim() || null,
                financeType: formData.financeType || null,
                notes: formData.notes?.trim() || null,
            };

            await createDailyEntry(newEntry);

            const [entriesData, summaryData] = await Promise.all([
                getDailyEntries(),
                getTodaySummary(),
            ]);

            setEntries(entriesData);
            setSummary(summaryData);
            setIsAddEntryOpen(false);
        } catch (saveError) {
            console.error(saveError);
            setSaveError("Could not save daily entry.");
        } finally {
            setSaving(false);
        }
    }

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
            </section>

            <OverviewCards
                loading={loading}
                error={error}
                summary={summary}
            />


            <button
                type="button"
                className="add-entry-button"
                onClick={openAddEntryModal}
            >
                + Add Daily Entry
            </button>

            <DailyEntriesHistory
                entries={entries}
                loading={loading}
                error={error}
                isOpen={isHistoryOpen}
                onToggle={() => setIsHistoryOpen((previous) => !previous)}
            />

            <AddDailyEntryModal
                isOpen={isAddEntryOpen}
                formData={formData}
                saving={saving}
                saveError={saveError}
                onClose={() => setIsAddEntryOpen(false)}
                onInputChange={handleInputChange}
                onSubmit={handleSubmit}
            />
        </div>
    );
}