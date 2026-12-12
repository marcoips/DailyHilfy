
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
