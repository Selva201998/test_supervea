"use client";

import { Extension } from "@tiptap/core";
import { Color } from "@tiptap/extension-color";
import { FontFamily } from "@tiptap/extension-font-family";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { AlignCenter, AlignLeft, AlignRight, Redo2, Undo2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface ComposeData {
    attachments?: File[];
    bcc?: string;
    cc?: string;
    message: string;
    subject: string;
    to: string;
}

type RewriteType = "shorter" | "formal" | "grammar";

interface Props {
    composeData: ComposeData;
    onSendEmail: () => void;
    setComposeData: React.Dispatch<React.SetStateAction<ComposeData>>;
}

export default function EmailComposeCard({ composeData, setComposeData, onSendEmail }: Props) {
    const [showCc, setShowCc] = useState(false);
    const [showBcc, setShowBcc] = useState(false);
    const [_loadingRewrite, setLoadingRewrite] = useState(false);

    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

    /* =========================
     FORMAT FILE SIZE
  ========================= */

    function _formatFileSize(bytes: number) {
        if (bytes < 1024) {
            return `${bytes} B`;
        }

        if (bytes < 1024 * 1024) {
            return `${(bytes / 1024).toFixed(1)} KB`;
        }

        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }

    /* =========================
     TIPTAP EDITOR
  ========================= */

    const FontSize = Extension.create({
        name: "fontSize",

        addGlobalAttributes() {
            return [
                {
                    types: ["textStyle"],
                    attributes: {
                        fontSize: {
                            default: null,
                            parseHTML: (element) => element.style.fontSize || null,

                            renderHTML: (attributes) => {
                                if (!attributes.fontSize) {
                                    return {};
                                }

                                return {
                                    style: `font-size: ${attributes.fontSize}`,
                                };
                            },
                        },
                    },
                },
            ];
        },
    });

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                bulletList: true,
                orderedList: true,
                listItem: true,
            }),
            Underline,
            TextStyle,
            Color,
            FontFamily,
            FontSize,
            TextAlign.configure({
                types: ["heading", "paragraph"],
            }),
            Link.configure({
                openOnClick: false,
            }),
        ],

        content: composeData.message,

        immediatelyRender: false,

        onUpdate({ editor }) {
            setComposeData((prev) => ({
                ...prev,
                message: editor.getHTML(),
            }));
        },
    });

    /* =========================
     SYNC EDITOR AFTER AI REWRITE
  ========================= */

    useEffect(() => {
        if (editor && editor.getHTML() !== composeData.message) {
            editor.commands.setContent(composeData.message);
        }
    }, [composeData.message, editor]);

    /* =========================
     ATTACHMENT UPLOAD
  ========================= */

    function handleAttachmentUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const files = Array.from(e.target.files || []);

        const validFiles = files.filter((file) => {
            if (file.size > MAX_FILE_SIZE) {
                alert(`${file.name} exceeds 10MB limit`);
                return false;
            }

            const alreadyExists = composeData.attachments?.some((f) => f.name === file.name);

            if (alreadyExists) {
                alert(`${file.name} already attached`);
                return false;
            }

            return true;
        });

        setComposeData((prev) => ({
            ...prev,
            attachments: [...(prev.attachments || []), ...validFiles],
        }));

        e.target.value = "";
    }

    /* =========================
     REMOVE ATTACHMENT
  ========================= */

    function _removeAttachment(index: number) {
        setComposeData((prev) => ({
            ...prev,
            attachments: prev.attachments?.filter((_, i) => i !== index) || [],
        }));
    }

    /* =========================
     AI REWRITE MESSAGE
  ========================= */

    async function rewriteMessage(type: RewriteType) {
        if (!composeData.message) {
            return;
        }

        try {
            setLoadingRewrite(true);

            const res = await fetch("/api/ai/email/rewrite", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: composeData.message,
                    type,
                }),
            });

            const data = await res.json();

            setComposeData((prev) => ({
                ...prev,
                message: data.message,
            }));
        } catch (error) {
            console.error("Rewrite failed:", error);
        } finally {
            setLoadingRewrite(false);
        }
    }

    return (
        <div className="w-full max-w-5xl rounded-xl border bg-white shadow-sm">
            {/* HEADER */}

            <div className="border-b px-6 py-4 font-semibold">Compose Email</div>

            {/* CONTENT */}

            <div className="space-y-4 px-3 py-4 sm:px-6 sm:py-5">
                {/* TO FIELD */}

                <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                    <label className="shrink-0 text-gray-500 text-sm sm:w-16">To</label>

                    <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:gap-3">
                        <input
                            className="w-full min-w-0 rounded-md border px-3 py-2 text-sm"
                            onChange={(e) => setComposeData((prev) => ({ ...prev, to: e.target.value }))}
                            placeholder="recipient@example.com"
                            value={composeData.to}
                        />

                        <div className="flex shrink-0 gap-3 text-gray-500 text-xs">
                            <button className="hover:text-black" onClick={() => setShowCc(!showCc)}>
                                Cc
                            </button>
                            <button className="hover:text-black" onClick={() => setShowBcc(!showBcc)}>
                                Bcc
                            </button>
                        </div>
                    </div>
                </div>

                {/* CC */}

                {showCc && (
                    <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                        <label className="w-16 text-gray-500 text-sm">Cc</label>

                        <input
                            className="w-full min-w-0 rounded-md border px-3 py-2 text-sm"
                            onChange={(e) =>
                                setComposeData((prev) => ({
                                    ...prev,
                                    cc: e.target.value,
                                }))
                            }
                            placeholder="cc@example.com"
                            value={composeData.cc || ""}
                        />
                    </div>
                )}

                {/* BCC */}

                {showBcc && (
                    <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                        <label className="w-16 text-gray-500 text-sm">Bcc</label>

                        <input
                            className="w-full min-w-0 rounded-md border px-3 py-2 text-sm"
                            onChange={(e) =>
                                setComposeData((prev) => ({
                                    ...prev,
                                    bcc: e.target.value,
                                }))
                            }
                            placeholder="bcc@example.com"
                            value={composeData.bcc || ""}
                        />
                    </div>
                )}

                {/* SUBJECT */}

                <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                    <label className="w-16 text-gray-500 text-sm">Subject</label>

                    <input
                        className="w-full min-w-0 rounded-md border px-3 py-2 text-sm"
                        onChange={(e) =>
                            setComposeData((prev) => ({
                                ...prev,
                                subject: e.target.value,
                            }))
                        }
                        placeholder="Vacation request"
                        value={composeData.subject}
                    />
                </div>

                {/* RESPONSE TIMELINE */}

                <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                    <label className="w-16 text-gray-500 text-sm">Reply by</label>

                    <select
                        className="w-full rounded-md border px-3 py-2 text-sm sm:w-auto"
                        onChange={(e) =>
                            setComposeData((prev) => ({
                                ...prev,
                                timeline: e.target.value as any,
                            }))
                        }
                        value={composeData.timeline}
                    >
                        <option value="immediate">Immediate</option>

                        <option value="same_day">Same day</option>

                        <option value="three_days">Within 3 days</option>

                        <option value="one_week">Within 1 week</option>
                    </select>
                </div>

                {/* TOOLBAR */}

                {/* EDITOR */}

                <EditorContent
                    className="min-h-[180px] w-full min-w-0 overflow-hidden rounded-md border px-3 py-3 text-sm sm:min-h-[200px]"
                    editor={editor}
                />

                <div className="flex w-full min-w-0 flex-wrap items-center gap-2 rounded-md border p-2">
                    <button
                        className="rounded p-2 hover:bg-gray-100 disabled:opacity-40"
                        disabled={!editor?.can().undo()}
                        onClick={() => editor?.chain().focus().undo().run()}
                    >
                        <Undo2 size={16} />
                    </button>

                    <button
                        className="rounded p-2 hover:bg-gray-100 disabled:opacity-40"
                        disabled={!editor?.can().redo()}
                        onClick={() => editor?.chain().focus().redo().run()}
                    >
                        <Redo2 size={16} />
                    </button>

                    {/* FONT FAMILY */}

                    <select
                        className="rounded border px-2 py-1 text-sm"
                        onChange={(e) => editor?.chain().focus().setFontFamily(e.target.value).run()}
                    >
                        <option value="">Fonts</option>
                        <option value="Arial">Arial</option>
                        <option value="Georgia">Georgia</option>
                        <option value="Courier New">Courier</option>
                        <option value="Times New Roman">Times</option>
                    </select>

                    {/* FONT SIZE */}

                    <select
                        className="rounded border px-2 py-1 text-sm"
                        onChange={(e) =>
                            editor
                                ?.chain()
                                .focus()
                                .setMark("textStyle", {
                                    fontSize: e.target.value,
                                })
                                .run()
                        }
                    >
                        <option value="">Sizes</option>
                        <option value="12px">Small</option>
                        <option value="16px">Normal</option>
                        <option value="20px">Large</option>
                        <option value="28px">Extra Large</option>
                    </select>

                    {/* TEXT COLOR */}

                    <input
                        className="h-8 w-8 cursor-pointer rounded border"
                        onChange={(e) => editor?.chain().focus().setColor(e.target.value).run()}
                        type="color"
                    />

                    {/* BOLD */}

                    <button className="px-2 font-bold" onClick={() => editor?.chain().focus().toggleBold().run()}>
                        B
                    </button>

                    {/* ITALIC */}

                    <button className="px-2 italic" onClick={() => editor?.chain().focus().toggleItalic().run()}>
                        I
                    </button>

                    {/* UNDERLINE */}

                    <button className="px-2 underline" onClick={() => editor?.chain().focus().toggleUnderline().run()}>
                        U
                    </button>

                    <button onClick={() => editor?.chain().focus().setTextAlign("left").run()}>
                        <AlignLeft size={16} />
                    </button>

                    <button onClick={() => editor?.chain().focus().setTextAlign("center").run()}>
                        <AlignCenter size={16} />
                    </button>

                    <button onClick={() => editor?.chain().focus().setTextAlign("right").run()}>
                        <AlignRight size={16} />
                    </button>

                    <button
                        className="rounded px-2 hover:bg-gray-100"
                        onClick={() => editor?.chain().focus().toggleBulletList().run()}
                    >
                        • List
                    </button>

                    <button
                        className="rounded px-2 hover:bg-gray-100"
                        onClick={() => editor?.chain().focus().toggleOrderedList().run()}
                    >
                        1. List
                    </button>
                    <button
                        className="rounded px-2 hover:bg-gray-100"
                        onClick={() => editor?.chain().focus().unsetAllMarks().run()}
                    >
                        Tx
                    </button>

                    {/* ATTACHMENTS */}

                    <div className="space-y-2">
                        <div className="flex items-center">
                            <label className="flex cursor-pointer items-center gap-1 text-gray-600 hover:text-black">
                                📎<span className="text-xs">Attach</span>
                                <input hidden multiple onChange={handleAttachmentUpload} type="file" />
                            </label>
                            <button
                                className="rounded px-2 text-gray-600 hover:text-black"
                                onClick={() => {
                                    const url = prompt("Enter URL");

                                    if (!url) {
                                        return;
                                    }

                                    editor?.chain().focus().setLink({ href: url }).run();
                                }}
                            >
                                🔗 <span className="text-xs">Insert Link</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* ATTENDEE + ROOM MANAGEMENT */}
                <div className="mt-8 space-y-6 rounded-xl border bg-gray-50 p-4 sm:p-6">
                    {/* HEADER */}
                    <div>
                        <h2 className="font-semibold text-lg">Attendee Availability & Meeting Resources</h2>

                        <p className="mt-1 text-gray-500 text-sm">
                            Manage attendee availability, room allocation, and meeting resources.
                        </p>
                    </div>

                    {/* AVAILABILITY */}
                    <div>
                        <label className="mb-3 block font-medium text-sm">Availability Status</label>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                {
                                    value: "available",
                                    label: "✅ Available",
                                    styles: "bg-green-50 border-green-300 text-green-700",
                                },
                                {
                                    value: "conflict",
                                    label: "❌ Conflict",
                                    styles: "bg-red-50 border-red-300 text-red-700",
                                },
                                {
                                    value: "unknown",
                                    label: "⚠ Unknown",
                                    styles: "bg-yellow-50 border-yellow-300 text-yellow-700",
                                },
                                {
                                    value: "mixed",
                                    label: "👥 Mixed",
                                    styles: "bg-blue-50 border-blue-300 text-blue-700",
                                },
                            ].map((item) => (
                                <button
                                    className={`rounded-md border px-4 py-3 text-sm transition-all duration-200 hover:scale-[1.02] ${item.styles}

    ${
        composeData.availabilityStatus === item.value
            ? "scale-[1.02] shadow-md ring-2 ring-black"
            : "opacity-80 hover:opacity-100"
    }
  `}
                                    key={item.value}
                                    onClick={() =>
                                        setComposeData({
                                            ...composeData,
                                            availabilityStatus: item.value,
                                        })
                                    }
                                    type="button"
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* ATTENDEES */}
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        <div>
                            <label className="mb-2 block font-medium text-sm">Attendees</label>

                            <textarea
                                className="min-h-[120px] w-full rounded-md border px-3 py-2 text-sm"
                                onChange={(e) =>
                                    setComposeData({
                                        ...composeData,
                                        attendees: e.target.value,
                                    })
                                }
                                placeholder="Enter attendee emails"
                                value={composeData.attendees || ""}
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-medium text-sm">Required Attendees</label>

                            <textarea
                                className="min-h-[120px] w-full rounded-md border px-3 py-2 text-sm"
                                onChange={(e) =>
                                    setComposeData({
                                        ...composeData,
                                        requiredAttendees: e.target.value,
                                    })
                                }
                                placeholder="Required attendees"
                                value={composeData.requiredAttendees || ""}
                            />
                        </div>
                    </div>

                    {/* DEPARTMENTS */}
                    <div>
                        <label className="mb-2 block font-medium text-sm">Departments / Business Units</label>

                        <input
                            className="w-full rounded-md border px-3 py-2 text-sm"
                            onChange={(e) =>
                                setComposeData({
                                    ...composeData,
                                    departments: e.target.value,
                                })
                            }
                            placeholder="Engineering, Finance..."
                            type="text"
                            value={composeData.departments || ""}
                        />
                    </div>

                    {/* ROOM */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block font-medium text-sm">Meeting Room</label>

                            <select
                                className="w-full rounded-md border px-3 py-2 text-sm"
                                onChange={(e) =>
                                    setComposeData({
                                        ...composeData,
                                        meetingRoom: e.target.value,
                                    })
                                }
                                value={composeData.meetingRoom || ""}
                            >
                                <option value="">Select Meeting Room</option>

                                <option>Room A - Executive Board Room</option>

                                <option>Room B - Innovation Lab</option>

                                <option>Room C - Collaboration Space</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block font-medium text-sm">Room Capacity</label>

                            <select
                                className="w-full rounded-md border px-3 py-2 text-sm"
                                onChange={(e) =>
                                    setComposeData({
                                        ...composeData,
                                        roomCapacity: e.target.value,
                                    })
                                }
                                value={composeData.roomCapacity || ""}
                            >
                                <option value="">Select Capacity</option>

                                <option>4 Seater</option>

                                <option>6 Seater</option>

                                <option>8 Seater</option>

                                <option>12 Seater</option>

                                <option>20+ Conference Hall</option>
                            </select>
                        </div>
                    </div>

                    {/* RESOURCES */}
                    <div>
                        <label className="mb-3 block font-medium text-sm">Meeting Room Resources</label>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                "Audio System",
                                "Projector",
                                "Screens",
                                "Conference Facilities",
                                "Video Conferencing",
                                "Whiteboard",
                                "Recording Setup",
                                "Catering",
                            ].map((resource) => (
                                <label
                                    className="flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-white"
                                    key={resource}
                                >
                                    <input
                                        checked={composeData.resources?.includes(resource)}
                                        onChange={(e) => {
                                            const current = composeData.resources || [];

                                            setComposeData({
                                                ...composeData,
                                                resources: e.target.checked
                                                    ? [...current, resource]
                                                    : current.filter((r) => r !== resource),
                                            });
                                        }}
                                        type="checkbox"
                                    />

                                    {resource}
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* AI REWRITE BUTTONS */}

                <div className="flex flex-wrap gap-2 pt-2">
                    <button
                        className="rounded-md border px-3 py-1 text-xs hover:bg-gray-100"
                        onClick={() => rewriteMessage("shorter")}
                    >
                        Shorter
                    </button>

                    <button
                        className="rounded-md border px-3 py-1 text-xs hover:bg-gray-100"
                        onClick={() => rewriteMessage("formal")}
                    >
                        More formal
                    </button>

                    <button
                        className="rounded-md border px-3 py-1 text-xs hover:bg-gray-100"
                        onClick={() => rewriteMessage("grammar")}
                    >
                        Fix grammar
                    </button>
                </div>

                <div className="flex items-center justify-center pt-3">
                    <Button onClick={onSendEmail}>Send Email</Button>
                </div>
            </div>
        </div>
    );
}
