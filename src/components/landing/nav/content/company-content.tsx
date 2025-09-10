import { Briefcase } from "@/components/icons/briefcase";
import { BuildingOffice } from "@/components/icons/building-office";
import { ChatBubble } from "@/components/icons/chat-bubble";
import { cn } from "@/lib/utils";
import { ContentLinkCard } from "./shared";

const ITEMS = [
    {
        icon: BuildingOffice,
        title: "About",
        href: "/company/about",
        description: "Everything you need to know about Supervea.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
    },
    {
        icon: Briefcase,
        title: "Careers",
        href: "/company/careers",
        description: "Overview of our open positions.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
    },
    {
        icon: ChatBubble,
        title: "Contact",
        href: "/company/contact",
        description: "Get in touch with our team.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
    },
];

const CompanyContent = () => {
    return (
        <div className="flex w-[350px] flex-col">
            <div className="grid grid-cols-3 gap-3 p-4">
                {ITEMS.map(({ icon: Icon, iconClassName, title, href, description }) => (
                    <ContentLinkCard
                        className="col-span-3 p-2"
                        description={description}
                        href={href}
                        icon={
                            <div className="shrink-0 rounded-md border border-neutral-200 bg-white/50 p-2 dark:border-white/20 dark:bg-white/10">
                                <Icon
                                    className={cn(
                                        "size-5 text-neutral-600 transition-colors dark:text-white/60",
                                        iconClassName
                                    )}
                                />
                            </div>
                        }
                        key={title}
                        showArrow
                        title={title}
                    />
                ))}
            </div>
        </div>
    );
};

export default CompanyContent;
