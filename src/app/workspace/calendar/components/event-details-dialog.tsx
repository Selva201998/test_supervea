"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { EventItem } from "@/store/productivity-store";
import { useProductivityStore } from "@/store/productivity-store";

interface Props {
    event: EventItem | null;
    onClose: () => void;
    open: boolean;
}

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
        if (!event) {
            return;
        }

        setTitle(event.title || "");

        setDate(event.date || "");

        setTime(event.time || "");

        setDescription(event.description || "");

        setLocation(event.location || "");
        setstakeHolders(event.stakeHolders || "");

        // reset edit mode every open
        setIsEditing(false);
    }, [event]);

    if (!event) {
        return null;
    }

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
        <Dialog onOpenChange={onClose} open={open}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>{isEditing ? "Edit Event" : "Event Details"}</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    <div>
                        <label className="font-medium text-sm">Title</label>

                        <input
                            className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                            disabled={!isEditing}
                            onChange={(e) => setTitle(e.target.value)}
                            value={title}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                            <label className="font-medium text-sm">Date</label>

                            <input
                                className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                                disabled={!isEditing}
                                onChange={(e) => setDate(e.target.value)}
                                type="date"
                                value={date}
                            />
                        </div>

                        <div>
                            <label className="font-medium text-sm">Time</label>

                            <input
                                className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                                disabled={!isEditing}
                                onChange={(e) => setTime(e.target.value)}
                                type="time"
                                value={time}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="font-medium text-sm">Location</label>

                        <input
                            className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                            disabled={!isEditing}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="Optional"
                            value={location}
                        />
                    </div>

                    <div>
                        <label className="font-medium text-sm">Stake holders</label>

                        <input
                            className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                            disabled={!isEditing}
                            onChange={(e) => setstakeHolders(e.target.value)}
                            placeholder="Optional"
                            value={stakeHolders}
                        />
                    </div>

                    <div>
                        <label className="font-medium text-sm">Description</label>

                        <textarea
                            className="mt-1 w-full resize-none rounded-md border px-3 py-2 text-sm"
                            disabled={!isEditing}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Add notes..."
                            rows={4}
                            value={description}
                        />
                    </div>
                </div>

                <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row">
                    <Button onClick={handleDelete} variant="destructive">
                        Delete Event
                    </Button>

                    <div className="flex justify-end gap-3">
                        <Button onClick={onClose} variant="outline">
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
