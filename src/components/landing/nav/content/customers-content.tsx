import { ArrowTrendingUp } from "@/components/icons/arrow-trending-up";
import { Globe } from "@/components/icons/globe";
import { ShieldCheck } from "@/components/icons/shield-check";
import { UserGroup } from "@/components/icons/user-group";
import { cn } from "@/lib/utils";
import { ContentLinkCard, contentTitleClassName } from "./shared";

const ITEMS = [
    {
        icon: ArrowTrendingUp,
        title: "Scale-ups",
        description: "Supervea for Scale-ups",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "/",
    },
    {
        icon: Globe,
        title: "Mid Market",
        description: "Supervea for Mid Market",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "/",
    },
    {
        icon: ShieldCheck,
        title: "Enterprise",
        description: "Supervea for Enterprise",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "/",
    },
];

const CustomersContent = () => {
    return (
        <div className="flex w-[400px] flex-col">
            <div className="flex h-full flex-col px-6 py-4">
                <ContentLinkCard
                    className="-mx-2"
                    description={"Learn how our customers are using our platform."}
                    href={"/"}
                    icon={
                        <div className="shrink-0 rounded-[10px] border border-neutral-200 bg-white/50 p-1 dark:border-white/20 dark:bg-white/10">
                            <UserGroup
                                className={cn(
                                    "size-6 text-neutral-600 transition-colors dark:text-white/60",
                                    "py-1 group-hover:[&_.snake1]:text-[#3776ab] group-hover:[&_.snake2]:text-[#ffd343] [&_.snake]:transition-colors"
                                )}
                            />
                        </div>
                    }
                    key={"customer-stories"}
                    showArrow
                    title={"Customer Stories"}
                />
            </div>
            <div className="px-4 pb-4">
                <p className={cn(contentTitleClassName, "mb-2 border-black-100 border-b pb-2 pl-2")}>
                    For every company size
                </p>
                <div className="grid grid-cols-1 gap-2">
                    {ITEMS.map(({ icon: Icon, title, href, description }) => (
                        <ContentLinkCard
                            description={description}
                            href={href}
                            icon={
                                <div className="shrink-0 rounded-md border border-neutral-200 bg-white/50 p-2.5 dark:border-white/20 dark:bg-white/10">
                                    <Icon className="size-4 text-neutral-600 transition-colors dark:text-white/60" />
                                </div>
                            }
                            key={title}
                            showArrow={false}
                            title={title}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CustomersContent;
