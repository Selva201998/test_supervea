"use client";

import { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { TextStyle } from "@tiptap/extension-text-style";
import TextAlign from "@tiptap/extension-text-align";
import { Color } from "@tiptap/extension-color";
import { FontFamily } from "@tiptap/extension-font-family";
import { Extension } from "@tiptap/core";
import Link from "@tiptap/extension-link";
import { Button } from "@/components/ui/button";

import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Undo2,
  Redo2,
} from "lucide-react";

type ComposeData = {
  to: string;
  cc?: string;
  bcc?: string;
  subject: string;
  message: string;
  attachments?: File[];
};

type RewriteType = "shorter" | "formal" | "grammar";

type Props = {
  composeData: ComposeData;
  setComposeData: React.Dispatch<React.SetStateAction<ComposeData>>;
  onSendEmail: () => void;
};

export default function EmailComposeCard({
  composeData,
  setComposeData,
  onSendEmail,
}: Props) {
  const [showCc, setShowCc] = useState(false);
  const [showBcc, setShowBcc] = useState(false);
  const [loadingRewrite, setLoadingRewrite] = useState(false);

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

  /* =========================
     FORMAT FILE SIZE
  ========================= */

  function formatFileSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;

    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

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
                if (!attributes.fontSize) return {};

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

      const alreadyExists = composeData.attachments?.some(
        (f) => f.name === file.name,
      );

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

  function removeAttachment(index: number) {
    setComposeData((prev) => ({
      ...prev,
      attachments: prev.attachments?.filter((_, i) => i !== index) || [],
    }));
  }

  /* =========================
     AI REWRITE MESSAGE
  ========================= */

  async function rewriteMessage(type: RewriteType) {
    if (!composeData.message) return;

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
    <div className="w-full max-w-5xl bg-white rounded-xl shadow-sm border">
      {/* HEADER */}

      <div className="px-6 py-4 border-b font-semibold">Compose Email</div>

      {/* CONTENT */}

      <div className="px-3 sm:px-6 py-4 sm:py-5 space-y-4">
        {/* TO FIELD */}

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0">
          <label className="text-sm sm:w-16 shrink-0 text-gray-500">To</label>

          <div className="flex-1 min-w-0 flex flex-col sm:flex-row gap-2 sm:gap-3">
            <input
              value={composeData.to}
              onChange={(e) =>
                setComposeData((prev) => ({ ...prev, to: e.target.value }))
              }
              placeholder="recipient@example.com"
              className="w-full min-w-0 border rounded-md px-3 py-2 text-sm"
            />

            <div className="flex gap-3 text-xs text-gray-500 shrink-0">
              <button
                onClick={() => setShowCc(!showCc)}
                className="hover:text-black"
              >
                Cc
              </button>
              <button
                onClick={() => setShowBcc(!showBcc)}
                className="hover:text-black"
              >
                Bcc
              </button>
            </div>
          </div>
        </div>

        {/* CC */}

        {showCc && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0">
            <label className="text-sm w-16 text-gray-500">Cc</label>

            <input
              value={composeData.cc || ""}
              onChange={(e) =>
                setComposeData((prev) => ({
                  ...prev,
                  cc: e.target.value,
                }))
              }
              placeholder="cc@example.com"
              className="w-full min-w-0 border rounded-md px-3 py-2 text-sm"
            />
          </div>
        )}

        {/* BCC */}

        {showBcc && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0">
            <label className="text-sm w-16 text-gray-500">Bcc</label>

            <input
              value={composeData.bcc || ""}
              onChange={(e) =>
                setComposeData((prev) => ({
                  ...prev,
                  bcc: e.target.value,
                }))
              }
              placeholder="bcc@example.com"
              className="w-full min-w-0 border rounded-md px-3 py-2 text-sm"
            />
          </div>
        )}

        {/* SUBJECT */}

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0">
          <label className="text-sm w-16 text-gray-500">Subject</label>

          <input
            value={composeData.subject}
            onChange={(e) =>
              setComposeData((prev) => ({
                ...prev,
                subject: e.target.value,
              }))
            }
            placeholder="Vacation request"
            className="w-full min-w-0 border rounded-md px-3 py-2 text-sm"
          />
        </div>

        {/* RESPONSE TIMELINE */}

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0">
          <label className="text-sm w-16 text-gray-500">Reply by</label>

          <select
            value={composeData.timeline}
            onChange={(e) =>
              setComposeData((prev) => ({
                ...prev,
                timeline: e.target.value as any,
              }))
            }
            className="w-full sm:w-auto border rounded-md px-3 py-2 text-sm"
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
          editor={editor}
          className="border rounded-md px-3 py-3 text-sm min-h-[180px] sm:min-h-[200px] w-full min-w-0 overflow-hidden"
        />

        <div className="flex flex-wrap items-center gap-2 border rounded-md p-2 w-full min-w-0">
          <button
            disabled={!editor?.can().undo()}
            onClick={() => editor?.chain().focus().undo().run()}
            className="p-2 rounded hover:bg-gray-100 disabled:opacity-40"
          >
            <Undo2 size={16} />
          </button>

          <button
            disabled={!editor?.can().redo()}
            onClick={() => editor?.chain().focus().redo().run()}
            className="p-2 rounded hover:bg-gray-100 disabled:opacity-40"
          >
            <Redo2 size={16} />
          </button>

          {/* FONT FAMILY */}

          <select
            onChange={(e) =>
              editor?.chain().focus().setFontFamily(e.target.value).run()
            }
            className="border rounded px-2 py-1 text-sm"
          >
            <option value="">Fonts</option>
            <option value="Arial">Arial</option>
            <option value="Georgia">Georgia</option>
            <option value="Courier New">Courier</option>
            <option value="Times New Roman">Times</option>
          </select>

          {/* FONT SIZE */}

          <select
            onChange={(e) =>
              editor
                ?.chain()
                .focus()
                .setMark("textStyle", {
                  fontSize: e.target.value,
                })
                .run()
            }
            className="border rounded px-2 py-1 text-sm"
          >
            <option value="">Sizes</option>
            <option value="12px">Small</option>
            <option value="16px">Normal</option>
            <option value="20px">Large</option>
            <option value="28px">Extra Large</option>
          </select>

          {/* TEXT COLOR */}

          <input
            type="color"
            onChange={(e) =>
              editor?.chain().focus().setColor(e.target.value).run()
            }
            className="w-8 h-8 border rounded cursor-pointer"
          />

          {/* BOLD */}

          <button
            onClick={() => editor?.chain().focus().toggleBold().run()}
            className="px-2 font-bold"
          >
            B
          </button>

          {/* ITALIC */}

          <button
            onClick={() => editor?.chain().focus().toggleItalic().run()}
            className="px-2 italic"
          >
            I
          </button>

          {/* UNDERLINE */}

          <button
            onClick={() => editor?.chain().focus().toggleUnderline().run()}
            className="px-2 underline"
          >
            U
          </button>

          <button
            onClick={() => editor?.chain().focus().setTextAlign("left").run()}
          >
            <AlignLeft size={16} />
          </button>

          <button
            onClick={() => editor?.chain().focus().setTextAlign("center").run()}
          >
            <AlignCenter size={16} />
          </button>

          <button
            onClick={() => editor?.chain().focus().setTextAlign("right").run()}
          >
            <AlignRight size={16} />
          </button>

          <button
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
            className="px-2 hover:bg-gray-100 rounded"
          >
            • List
          </button>

          <button
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
            className="px-2 hover:bg-gray-100 rounded"
          >
            1. List
          </button>
          <button
            onClick={() => editor?.chain().focus().unsetAllMarks().run()}
            className="px-2 hover:bg-gray-100 rounded"
          >
            Tx
          </button>

          {/* ATTACHMENTS */}

          <div className="space-y-2">
            <div className="flex items-center">
              <label className="cursor-pointer flex items-center gap-1 text-gray-600 hover:text-black">
                📎
                <span className="text-xs">Attach</span>
                <input
                  type="file"
                  multiple
                  hidden
                  onChange={handleAttachmentUpload}
                />
              </label>
              <button
                onClick={() => {
                  const url = prompt("Enter URL");

                  if (!url) return;

                  editor?.chain().focus().setLink({ href: url }).run();
                }}
                className="px-2 rounded text-gray-600 hover:text-black"
              >
                🔗 <span className="text-xs">Insert Link</span>
              </button>
            </div>
          </div>
        </div>

        {/* ATTENDEE + ROOM MANAGEMENT */}
        <div className="mt-8 border rounded-xl p-4 sm:p-6 bg-gray-50 space-y-6">
          {/* HEADER */}
          <div>
            <h2 className="text-lg font-semibold">
              Attendee Availability & Meeting Resources
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Manage attendee availability, room allocation, and meeting
              resources.
            </p>
          </div>

          {/* AVAILABILITY */}
          <div>
            <label className="block text-sm font-medium mb-3">
              Availability Status
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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
                  key={item.value}
                  type="button"
                  onClick={() =>
                    setComposeData({
                      ...composeData,
                      availabilityStatus: item.value,
                    })
                  }
                  className={`
    border rounded-md px-4 py-3 text-sm transition-all duration-200
    hover:scale-[1.02]
    ${item.styles}

    ${
      composeData.availabilityStatus === item.value
        ? "ring-2 ring-black shadow-md scale-[1.02]"
        : "opacity-80 hover:opacity-100"
    }
  `}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* ATTENDEES */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Attendees
              </label>

              <textarea
                value={composeData.attendees || ""}
                onChange={(e) =>
                  setComposeData({
                    ...composeData,
                    attendees: e.target.value,
                  })
                }
                placeholder="Enter attendee emails"
                className="w-full border rounded-md px-3 py-2 text-sm min-h-[120px]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Required Attendees
              </label>

              <textarea
                value={composeData.requiredAttendees || ""}
                onChange={(e) =>
                  setComposeData({
                    ...composeData,
                    requiredAttendees: e.target.value,
                  })
                }
                placeholder="Required attendees"
                className="w-full border rounded-md px-3 py-2 text-sm min-h-[120px]"
              />
            </div>
          </div>

          {/* DEPARTMENTS */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Departments / Business Units
            </label>

            <input
              value={composeData.departments || ""}
              onChange={(e) =>
                setComposeData({
                  ...composeData,
                  departments: e.target.value,
                })
              }
              type="text"
              placeholder="Engineering, Finance..."
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
          </div>

          {/* ROOM */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Meeting Room
              </label>

              <select
                value={composeData.meetingRoom || ""}
                onChange={(e) =>
                  setComposeData({
                    ...composeData,
                    meetingRoom: e.target.value,
                  })
                }
                className="w-full border rounded-md px-3 py-2 text-sm"
              >
                <option value="">Select Meeting Room</option>

                <option>Room A - Executive Board Room</option>

                <option>Room B - Innovation Lab</option>

                <option>Room C - Collaboration Space</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Room Capacity
              </label>

              <select
                value={composeData.roomCapacity || ""}
                onChange={(e) =>
                  setComposeData({
                    ...composeData,
                    roomCapacity: e.target.value,
                  })
                }
                className="w-full border rounded-md px-3 py-2 text-sm"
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
            <label className="block text-sm font-medium mb-3">
              Meeting Room Resources
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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
                  key={resource}
                  className="flex items-center gap-2 border rounded-md px-3 py-2 text-sm cursor-pointer hover:bg-white"
                >
                  <input
                    type="checkbox"
                    checked={composeData.resources?.includes(resource) || false}
                    onChange={(e) => {
                      const current = composeData.resources || [];

                      setComposeData({
                        ...composeData,
                        resources: e.target.checked
                          ? [...current, resource]
                          : current.filter((r) => r !== resource),
                      });
                    }}
                  />

                  {resource}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* AI REWRITE BUTTONS */}

        <div className="flex gap-2 flex-wrap pt-2">
          <button
            onClick={() => rewriteMessage("shorter")}
            className="px-3 py-1 text-xs border rounded-md hover:bg-gray-100"
          >
            Shorter
          </button>

          <button
            onClick={() => rewriteMessage("formal")}
            className="px-3 py-1 text-xs border rounded-md hover:bg-gray-100"
          >
            More formal
          </button>

          <button
            onClick={() => rewriteMessage("grammar")}
            className="px-3 py-1 text-xs border rounded-md hover:bg-gray-100"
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
