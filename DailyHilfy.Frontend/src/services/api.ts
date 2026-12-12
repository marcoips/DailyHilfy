
import type { DailyEntry } from "../types/DailyEntry";

const API_BASE_URL = "https://localhost:7099/api";

export async function getDailyEntries(): Promise<DailyEntry[]> {
    const response = await fetch(`${API_BASE_URL}/DailyEntry`);

    if (!response.ok) {
        throw new Error("Failed to fetch daily entries.");
    }

    return response.json() as Promise<DailyEntry[]>;
}