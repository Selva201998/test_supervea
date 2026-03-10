export default function EmailBlock({ data }: any) {
  return (
    <div className="bg-white border rounded-lg p-6 shadow-sm space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <input
          defaultValue={data.to}
          placeholder="Recipient"
          className="border p-2 rounded-md text-sm"
        />

        <input
          defaultValue={data.subject}
          placeholder="Subject"
          className="border p-2 rounded-md text-sm"
        />
      </div>

      <textarea
        defaultValue={data.body}
        rows={10}
        className="border p-3 rounded-md text-sm w-full"
      />

      <div className="flex gap-2">
        <button className="bg-black text-white px-4 py-2 rounded-md text-sm">
          Send
        </button>

        <button className="bg-gray-100 px-4 py-2 rounded-md text-sm">
          Edit with AI
        </button>

        <button className="bg-gray-100 px-4 py-2 rounded-md text-sm">
          Copy
        </button>
      </div>
    </div>
  );
}
