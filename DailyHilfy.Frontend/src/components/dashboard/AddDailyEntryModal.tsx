import type { FormEvent } from "react";
import type { CreateDailyEntry } from "../../types/DailyEntry";

interface AddDailyEntryModalProps {
    isOpen: boolean;
    formData: CreateDailyEntry;
    saving: boolean;
    saveError: string | null;
    isEditing?: boolean;
    onClose: () => void;
    onInputChange: (
        field: keyof CreateDailyEntry,
        value: string | number | null
    ) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export default function AddDailyEntryModal({
    isOpen,
    formData,
    saving,
    saveError,
    isEditing = false,
    onClose,
    onInputChange,
    onSubmit,
}: AddDailyEntryModalProps) {
    if (!isOpen) {
        return null;
    }

    return (
        <div className="modal-overlay">
            <div
                className="modal-content"
                role="dialog"
                aria-modal="true"
                aria-labelledby="add-entry-title"
            >
                <div className="modal-header">
                    <h2 id="add-entry-title">
                        {isEditing ? "Edit Daily Entry" : "Add Daily Entry"}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={onSubmit} className="daily-entry-form">
                    <div className="form-group">
                        <label htmlFor="entry-date">Date</label>
                        <input
                            id="entry-date"
                            type="date"
                            value={formData.date}
                            max={new Date().toLocaleDateString("en-CA")}
                            onChange={(event) =>
                                onInputChange("date", event.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="form-section">
                        <h3>Productivity</h3>

                        <div className="form-group">
                            <label htmlFor="work-minutes">Work Minutes</label>
                            <input
                                id="work-minutes"
                                type="number"
                                min="0"
                                max="1440"
                                value={formData.workMinutes}
                                onChange={(event) =>
                                    onInputChange(
                                        "workMinutes",
                                        Number(event.target.value)
                                    )
                                }
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="work-description">
                                Work Description
                            </label>
                            <input
                                id="work-description"
                                type="text"
                                value={formData.workDescription ?? ""}
                                onChange={(event) =>
                                    onInputChange(
                                        "workDescription",
                                        event.target.value
                                    )
                                }
                                maxLength={500}
                            />
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Exercise</h3>

                        <div className="form-group">
                            <label htmlFor="exercise-minutes">
                                Exercise Minutes
                            </label>
                            <input
                                id="exercise-minutes"
                                type="number"
                                min="0"
                                max="1440"
                                value={formData.exerciseMinutes}
                                onChange={(event) =>
                                    onInputChange(
                                        "exerciseMinutes",
                                        Number(event.target.value)
                                    )
                                }
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="exercise-description">
                                Exercise Description
                            </label>
                            <input
                                id="exercise-description"
                                type="text"
                                value={formData.exerciseDescription ?? ""}
                                onChange={(event) =>
                                    onInputChange(
                                        "exerciseDescription",
                                        event.target.value
                                    )
                                }
                                maxLength={500}
                            />
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Finance</h3>

                        <div className="form-group">
                            <label htmlFor="finance-amount">Amount (€)</label>
                            <input
                                id="finance-amount"
                                type="number"
                                min="0"
                                step="0.01"
                                value={formData.financeAmount ?? ""}
                                onChange={(event) =>
                                    onInputChange(
                                        "financeAmount",
                                        event.target.value === ""
                                            ? null
                                            : Number(event.target.value)
                                    )
                                }
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="finance-type">Type</label>
                            <select
                                id="finance-type"
                                value={formData.financeType ?? ""}
                                onChange={(event) =>
                                    onInputChange("financeType", event.target.value)
                                }
                            >
                                <option value="">Select type</option>
                                <option value="Income">Income</option>
                                <option value="Expense">Expense</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="finance-description">
                                Description
                            </label>
                            <input
                                id="finance-description"
                                type="text"
                                value={formData.financeDescription ?? ""}
                                onChange={(event) =>
                                    onInputChange(
                                        "financeDescription",
                                        event.target.value
                                    )
                                }
                                maxLength={500}
                            />
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Notes</h3>
                        <div className="form-group">
                            <label htmlFor="entry-notes">Additional notes</label>
                            <textarea
                                id="entry-notes"
                                value={formData.notes ?? ""}
                                onChange={(event) =>
                                    onInputChange("notes", event.target.value)
                                }
                                maxLength={2000}
                                placeholder="Anything else worth recording today?"
                            />
                        </div>
                    </div>

                    {saveError && <p className="form-error">{saveError}</p>}

                    <div className="form-actions">
                        <button type="button" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" disabled={saving}>
                            {saving
                                ? "Saving..."
                                : isEditing
                                    ? "Update Entry"
                                    : "Save Entry"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}