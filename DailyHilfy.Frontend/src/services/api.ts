
import type {
    DailyEntry,
    DailyDashboardSummary,
    CreateDailyEntry,
    AnalyticsResponse,
} from "../types/DailyEntry";

const API_BASE_URL = "https://localhost:7099/api";

export async function getDailyEntries(): Promise<DailyEntry[]> {
    const response = await fetch(`${API_BASE_URL}/DailyEntry`);

    if (!response.ok) {
        throw new Error("Failed to fetch daily entries.");
    }

    return response.json() as Promise<DailyEntry[]>;
}

export async function getTodaySummary(): Promise<DailyDashboardSummary> {
    const response = await fetch(`${API_BASE_URL}/DailyEntry/summary/today`);

    if (!response.ok) {
        throw new Error("Failed to fetch today's summary.");
    }

    return response.json() as Promise<DailyDashboardSummary>;
}

export async function getAnalytics(
    period: "Today" | "Last7Days" | "Last30Days" | "AllTime" = "Last7Days"
): Promise<AnalyticsResponse> {
    const response = await fetch(
        `${API_BASE_URL}/Analytics?period=${period}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch analytics.");
    }

    return response.json() as Promise<AnalyticsResponse>;
}

export async function createDailyEntry(entry: CreateDailyEntry): Promise<DailyEntry> {
    const response = await fetch(`${API_BASE_URL}/DailyEntry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
    });

    if (!response.ok) {
        throw new Error("Failed to create daily entry.");
    }

    return response.json() as Promise<DailyEntry>;
}

export async function updateDailyEntry(id: number, entry: CreateDailyEntry): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/DailyEntry/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
    });

    if (!response.ok) {
        throw new Error("Failed to update daily entry.");
    }
}

export async function deleteDailyEntry(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/DailyEntry/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Failed to delete daily entry.");
    }
}
