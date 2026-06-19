export default function EmailBlock({ data }: any) {
    return (
        <div className="space-y-4 rounded-lg border bg-white p-6 shadow-sm">
            <div className="grid grid-cols-2 gap-4">
                <input className="rounded-md border p-2 text-sm" defaultValue={data.to} placeholder="Recipient" />

                <input className="rounded-md border p-2 text-sm" defaultValue={data.subject} placeholder="Subject" />
            </div>

            <textarea className="w-full rounded-md border p-3 text-sm" defaultValue={data.body} rows={10} />

            <div className="flex gap-2">
                <button className="rounded-md bg-black px-4 py-2 text-sm text-white">Send</button>

                <button className="rounded-md bg-gray-100 px-4 py-2 text-sm">Edit with AI</button>

                <button className="rounded-md bg-gray-100 px-4 py-2 text-sm">Copy</button>
            </div>
        </div>
    );
}
