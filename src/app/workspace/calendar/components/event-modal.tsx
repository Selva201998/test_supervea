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
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-[400px] rounded-xl shadow-lg p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold mb-4 break-words">
          Create Event – {date.toLocaleDateString()}
        </h2>

        <div className="space-y-3">
          <div>
            <input
              type="text"
              placeholder="Event title"
              value={title}
              maxLength={60}
              onChange={(e) => {
                setTitle(e.target.value);

                if (error) setError("");
              }}
              className="w-full border rounded-md p-2 text-sm"
            />

            {error && <p className="text-sm text-red-500 mt-1">{error}</p>}

            <div className="text-right text-xs text-gray-400 mt-1">
              {title.length}/60
            </div>
          </div>

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full border rounded-md p-2 text-sm"
          />
        </div>

        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-4 py-2 rounded-md border">
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className={`px-4 py-2 rounded-md text-white transition ${
              title.trim()
                ? "bg-black hover:bg-gray-800"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
