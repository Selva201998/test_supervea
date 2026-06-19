"use client";

import { useState } from "react";

interface Props {
    date: Date;
    onClose: () => void;
    onCreate: (title: string, time: string) => void;
}

export default function EventModal({ date, onClose, onCreate }: Props) {
    const [title, setTitle] = useState("");

    const [time, setTime] = useState("09:00");

    const [error, setError] = useState("");

    function handleSave() {
        if (!title.trim()) {
            setError("Event title is required");

            return;
        }

        setError("");

        onCreate(title, time);
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
            <div
                className="w-full max-w-[400px] rounded-xl bg-white p-6 shadow-lg"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="mb-4 break-words font-semibold text-lg">Create Event – {date.toLocaleDateString()}</h2>

                <div className="space-y-3">
                    <div>
                        <input
                            className="w-full rounded-md border p-2 text-sm"
                            maxLength={60}
                            onChange={(e) => {
                                setTitle(e.target.value);

                                if (error) {
                                    setError("");
                                }
                            }}
                            placeholder="Event title"
                            type="text"
                            value={title}
                        />

                        {error && <p className="mt-1 text-red-500 text-sm">{error}</p>}

                        <div className="mt-1 text-right text-gray-400 text-xs">{title.length}/60</div>
                    </div>

                    <input
                        className="w-full rounded-md border p-2 text-sm"
                        onChange={(e) => setTime(e.target.value)}
                        type="time"
                        value={time}
                    />
                </div>

                <div className="mt-6 flex flex-col justify-end gap-3 sm:flex-row">
                    <button className="rounded-md border px-4 py-2" onClick={onClose}>
                        Cancel
                    </button>

                    <button
                        className={`rounded-md px-4 py-2 text-white transition ${
                            title.trim() ? "bg-black hover:bg-gray-800" : "cursor-not-allowed bg-gray-400"
                        }`}
                        disabled={!title.trim()}
                        onClick={handleSave}
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}
