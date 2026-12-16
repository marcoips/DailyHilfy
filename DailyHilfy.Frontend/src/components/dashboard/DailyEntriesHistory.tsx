
import { ChevronDown, Pencil, Trash2 } from "lucide-react";
import type { DailyEntry } from "../../types/DailyEntry";

interface DailyEntriesHistoryProps {
    entries: DailyEntry[];
    loading: boolean;
    error: string | null;
    isOpen: boolean;
    onToggle: () => void;
    onEdit: (entry: DailyEntry) => void;
    onDelete: (entry: DailyEntry) => void;
    deletingEntryId: number | null;
}

export default function DailyEntriesHistory({
    entries,
    loading,
    error,
    isOpen,
    onToggle,
    onEdit,
    onDelete,
    deletingEntryId,
}: DailyEntriesHistoryProps) {
    return (
        <section className="history-section">
            <button
                type="button"
                className="history-toggle"
                onClick={onToggle}
                aria-expanded={isOpen}
            >
                <div className="history-header">
                    <div>
                        <h2>Daily Entries History</h2>
                        <p>Your recorded daily activities.</p>
                    </div>

                    <div className="history-toggle-right">
                        <span>{entries.length} records</span>
                        <ChevronDown
                            size={20}
                            className={isOpen ? "history-chevron open" : "history-chevron"}
                        />
                    </div>
                </div>
            </button>

            {isOpen && (
                <>
                    {loading ? (
                        <p className="empty-history">Loading entries...</p>
                    ) : error ? (
                        <p className="empty-history">{error}</p>
                    ) : entries.length === 0 ? (
                        <p className="empty-history">
                            No daily entries recorded yet.
                        </p>
                    ) : (
                        <div className="history-list">
                            {entries.map((entry) => (
                                <div className="history-card" key={entry.id}>
                                    <div className="history-card-header">
                                        <h3>
                                            {new Date(`${entry.date}T00:00:00`).toLocaleDateString(
                                                "en-GB",
                                                {
                                                    day: "2-digit",
                                                    month: "short",
                                                    year: "numeric",
                                                }
                                            )}
                                        </h3>

                                        <div className="history-card-actions">
                                            <span>#{entry.id}</span>

                                            <button
                                                type="button"
                                                className="history-edit-button"
                                                onClick={() => onEdit(entry)}
                                            >
                                                <Pencil size={14} />
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                className="history-delete-button"
                                                onClick={() => onDelete(entry)}
                                                disabled={deletingEntryId === entry.id}
                                            >
                                                <Trash2 size={14} />
                                                {deletingEntryId === entry.id
                                                    ? "Deleting..."
                                                    : "Delete"}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="history-details">
                                        <div>
                                            <small>Productivity</small>
                                            <strong>{entry.workMinutes} min</strong>
                                            {entry.workDescription && (
                                                <p>{entry.workDescription}</p>
                                            )}
                                        </div>

                                        <div>
                                            <small>Exercise</small>
                                            <strong>{entry.exerciseMinutes} min</strong>
                                            {entry.exerciseDescription && (
                                                <p>{entry.exerciseDescription}</p>
                                            )}
                                        </div>

                                        <div>
                                            <small>Finance</small>
                                            <strong>
                                                {entry.financeAmount !== null
                                                    ? `${entry.financeType === "Income" ? "+" : entry.financeType === "Expense" ? "-" : ""}€${entry.financeAmount.toFixed(2)}`
                                                    : "—"}
                                            </strong>
                                            {entry.financeDescription && (
                                                <p>{entry.financeDescription}</p>
                                            )}
                                        </div>
                                    </div>

                                    {entry.notes && (
                                        <div className="history-notes">
                                            <small>Notes</small>
                                            <p>{entry.notes}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}
        </section>
    );
}
