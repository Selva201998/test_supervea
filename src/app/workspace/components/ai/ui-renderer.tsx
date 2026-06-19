interface UIBlock {
    items: string[];
    title: string;
    type: "task_list";
}

export function UIRenderer({ ui }: { ui: UIBlock | null }) {
    if (!ui) {
        return null;
    }

    switch (ui.type) {
        case "task_list":
            return (
                <div className="mt-4 rounded-lg border bg-gray-50 p-4">
                    <h4 className="mb-2 font-medium">{ui.title}</h4>
                    <ul className="list-disc pl-5 text-gray-700 text-sm">
                        {ui.items.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </div>
            );

        default:
            return null;
    }
}
