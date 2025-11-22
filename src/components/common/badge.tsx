const Badge = ({ badgeTitle, className }: { badgeTitle: string; className?: string }) => {
    return (
        <div
            className={`relative mx-auto flex w-fit items-center gap-2 overflow-hidden rounded-full border border border-neutral-200 px-3 py-1.5 font-medium text-neutral-600 text-xs leading-tight ${className}`}
        >
            <div
                className="flex size-4 items-center justify-center rounded bg-orange-400"
                style={{
                    borderRadius: "50%",
                    backgroundColor: "#252525",
                }}
            >
                <svg
                    height="123"
                    version="1.1"
                    viewBox="0 0 123 123"
                    width="123"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                >
                    <title>Supervea Logo</title>
                    <image
                        height="123"
                        width="123"
                        xlinkHref="data:image/png;base64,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"
                    />
                </svg>
            </div>
            {badgeTitle}
        </div>
    );
};

export default Badge;
