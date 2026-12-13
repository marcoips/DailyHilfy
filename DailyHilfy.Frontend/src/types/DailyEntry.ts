
export interface DailyEntry {
    id: number;
    date: string;
    workMinutes: number;
    workDescription: string | null;
    exerciseMinutes: number;
    exerciseDescription: string | null;
    financeAmount: number | null;
    financeType: string | null;
    financeDescription: string | null;
    notes: string | null;
}

export interface DailyDashboardSummary {
    date: string;
    workMinutes: number;
    exerciseMinutes: number;
    totalExpenses: number;
    entryCount: number;
}

export interface CreateDailyEntry {
    date: string;
    workMinutes: number;
    workDescription: string | null;
    exerciseMinutes: number;
    exerciseDescription: string | null;
    financeAmount: number | null;
    financeType: string | null;
    financeDescription: string | null;
    notes: string | null;
}
