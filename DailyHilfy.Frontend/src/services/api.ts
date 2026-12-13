
import type { DailyEntry } from "../types/DailyEntry";
import type { DailyDashboardSummary } from "../types/DailyEntry";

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