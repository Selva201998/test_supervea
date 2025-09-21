type Props = {
    title: string;
};

const SectionBadge = ({ title }: Props) => {
    return (
        <div className="flex items-center justify-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-2.5 py-1">
            <div className="relative flex h-1.5 w-1.5 items-center justify-center rounded-full bg-primary/60">
                <div className="flex h-2 w-2 animate-ping items-center justify-center rounded-full bg-primary/40">
                    <div className="flex h-2 w-2 animate-ping items-center justify-center rounded-full bg-primary/30" />
                </div>
                <div className="-translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2 flex h-1.5 w-1.5 items-center justify-center rounded-full bg-primary" />
            </div>
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text font-medium text-sm text-transparent">
                {title}
            </span>
        </div>
    );
};

export default SectionBadge;
