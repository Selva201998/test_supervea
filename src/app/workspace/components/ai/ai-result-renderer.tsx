export default function AIResultRenderer({ stage, output }: { stage: string; output: any }) {
    if (stage === "STREAMING_RESPONSE") {
        return <p className="text-gray-500 text-sm">Thinking…</p>;
    }

    if (!output) {
        return <p className="text-gray-400 text-sm">No insights yet</p>;
    }

    if (output.type === "workspace_summary") {
        return (
            <div className="space-y-2">
                <h4 className="font-medium">{output.title}</h4>
                {output.items.map((item: any, i: number) => (
                    <div className="flex justify-between text-sm" key={i}>
                        <span>{item.label}</span>
                        <span className="font-medium">{item.value}</span>
                    </div>
                ))}
            </div>
        );
    }

    return <pre className="rounded bg-muted p-3 text-xs">{JSON.stringify(output, null, 2)}</pre>;
}
