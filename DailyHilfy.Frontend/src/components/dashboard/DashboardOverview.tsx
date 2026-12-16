import { useEffect, useState } from "react";
import {
    getDailyEntries,
    getTodaySummary,
    createDailyEntry,
    updateDailyEntry,
    deleteDailyEntry,
} from "../../services/api";
import type {
    DailyEntry,
    DailyDashboardSummary,
    CreateDailyEntry,
} from "../../types/DailyEntry";
import OverviewCards from "./OverviewCards";
import DailyEntriesHistory from "./DailyEntriesHistory";
import AddDailyEntryModal from "./AddDailyEntryModal";
import AnalyticsOverview from "../analytics/AnalyticsOverview";
import WeatherWidget from "./WeatherWidget";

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
    const [editingEntryId, setEditingEntryId] = useState<number | null>(null);

    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [deletingEntryId, setDeletingEntryId] = useState<number | null>(null);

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
        setFormData((previous) => ({ ...previous, [field]: value }));
    }

    function openAddEntryModal() {
        setEditingEntryId(null);
        setFormData(createEmptyForm());
        setSaveError(null);
        setIsAddEntryOpen(true);
    }

    function openEditEntryModal(entry: DailyEntry) {
        setEditingEntryId(entry.id);
        setFormData({
            date: entry.date,
            workMinutes: entry.workMinutes,
            workDescription: entry.workDescription ?? "",
            exerciseMinutes: entry.exerciseMinutes,
            exerciseDescription: entry.exerciseDescription ?? "",
            financeAmount: entry.financeAmount,
            financeType: entry.financeType ?? "",
            financeDescription: entry.financeDescription ?? "",
            notes: entry.notes ?? "",
        });
        setSaveError(null);
        setIsAddEntryOpen(true);
    }

    async function refreshDashboard() {
        const [entriesData, summaryData] = await Promise.all([
            getDailyEntries(),
            getTodaySummary(),
        ]);

        setEntries(entriesData);
        setSummary(summaryData);
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSaving(true);
        setSaveError(null);

        try {
            const entryData: CreateDailyEntry = {
                ...formData,
                workDescription: formData.workDescription?.trim() || null,
                exerciseDescription: formData.exerciseDescription?.trim() || null,
                financeDescription: formData.financeDescription?.trim() || null,
                financeType: formData.financeType || null,
                notes: formData.notes?.trim() || null,
            };

            if (editingEntryId !== null) {
                await updateDailyEntry(editingEntryId, entryData);
            } else {
                await createDailyEntry(entryData);
            }

            await refreshDashboard();
            setIsAddEntryOpen(false);
            setEditingEntryId(null);
        } catch (saveError) {
            console.error(saveError);
            setSaveError(
                editingEntryId !== null
                    ? "Could not update daily entry."
                    : "Could not save daily entry."
            );
        } finally {
            setSaving(false);
        }
    }

    async function handleDeleteEntry(entry: DailyEntry) {
        const confirmed = window.confirm(
            `Are you sure you want to delete the entry from ${entry.date}?`
        );

        if (!confirmed) return;

        setDeletingEntryId(entry.id);

        try {
            await deleteDailyEntry(entry.id);
            await refreshDashboard();
        } catch (deleteError) {
            console.error(deleteError);
            window.alert("Could not delete daily entry. Please try again.");
        } finally {
            setDeletingEntryId(null);
        }
    }

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Track your progress and daily activities.</p>
                </div>
            </div>

            <div className="dashboard-widgets">
                <WeatherWidget />
            </div>

            <OverviewCards
                loading={loading}
                error={error}
                summary={summary}
            />

            <AnalyticsOverview />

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
                onEdit={openEditEntryModal}
                onDelete={handleDeleteEntry}
                deletingEntryId={deletingEntryId}
            />

            <AddDailyEntryModal
                isOpen={isAddEntryOpen}
                formData={formData}
                saving={saving}
                saveError={saveError}
                isEditing={editingEntryId !== null}
                onClose={() => {
                    setIsAddEntryOpen(false);
                    setEditingEntryId(null);
                }}
                onInputChange={handleInputChange}
                onSubmit={handleSubmit}
            />
        </div>
    );
}
