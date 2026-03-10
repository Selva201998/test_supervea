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

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-[400px] rounded-xl shadow-lg p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold mb-4">
          Create Event – {date.toLocaleDateString()}
        </h2>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Event title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-md p-2"
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full border rounded-md p-2"
          />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-4 py-2 rounded-md border">
            Cancel
          </button>

          <button
            onClick={() => onCreate(title, time)}
            className="px-4 py-2 rounded-md bg-black text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
