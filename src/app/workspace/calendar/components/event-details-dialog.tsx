"use client";

import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { useProductivityStore } from "@/store/productivity-store";

import type { EventItem } from "@/store/productivity-store";

type Props = {
  event: EventItem | null;
  open: boolean;
  onClose: () => void;
};

export default function EventDetailsDialog({ event, open, onClose }: Props) {
  const updateEvent = useProductivityStore((s) => s.updateEvent);

  const deleteEvent = useProductivityStore((s) => s.deleteEvent);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(event?.title || "");
  const [date, setDate] = useState(event?.date || "");
  const [time, setTime] = useState(event?.time || "");
  const [description, setDescription] = useState(event?.description || "");
  const [location, setLocation] = useState(event?.location || "");
  const [stakeHolders, setstakeHolders] = useState(event?.stakeHolders || "");

  useEffect(() => {
    if (!event) return;

    setTitle(event.title || "");

    setDate(event.date || "");

    setTime(event.time || "");

    setDescription(event.description || "");

    setLocation(event.location || "");
    setstakeHolders(event.stakeHolders || "");

    // reset edit mode every open
    setIsEditing(false);
  }, [event, open]);

  if (!event) return null;

  function handleSave() {
    updateEvent(event.id, {
      title,
      date,
      time,
      description,
      location,
      stakeHolders,
    });

    setIsEditing(false);
  }

  function handleDelete() {
    deleteEvent(event.id);

    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Event" : "Event Details"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Title</label>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={!isEditing}
              className="w-full mt-1 border rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium">Date</label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                disabled={!isEditing}
                className="w-full mt-1 border rounded-md px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Time</label>

              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                disabled={!isEditing}
                className="w-full mt-1 border rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Location</label>

            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              disabled={!isEditing}
              placeholder="Optional"
              className="w-full mt-1 border rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Stake holders</label>

            <input
              value={stakeHolders}
              onChange={(e) => setstakeHolders(e.target.value)}
              disabled={!isEditing}
              placeholder="Optional"
              className="w-full mt-1 border rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={!isEditing}
              rows={4}
              placeholder="Add notes..."
              className="w-full mt-1 border rounded-md px-3 py-2 text-sm resize-none"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-3 mt-6">
          <Button variant="destructive" onClick={handleDelete}>
            Delete Event
          </Button>

          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>

            {isEditing ? (
              <Button onClick={handleSave}>Save Changes</Button>
            ) : (
              <Button onClick={() => setIsEditing(true)}>Edit Event</Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
