import { UserGroup } from "@/components/icons/user-group";
import { SOLUTIONS_LIST } from "@/lib/nav-content";
import { cn } from "@/lib/utils";
import { ContentLinkCard, contentTitleClassName } from "./shared";

const SolutionsContent = () => {
    return (
        <div className="flex w-[400px] flex-col">
            <div className="flex h-full flex-col px-6 py-4">
                <ContentLinkCard
                    className="-mx-2"
                    description={"AI Workflow Intelligence built around how your business actually operates."}
                    href={"#"}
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
                    key={"solutions-overview"}
                    showArrow
                    title={"Solutions Overview"}
                />
            </div>
            <div className="px-4 pb-4">
                <p className={cn(contentTitleClassName, "mb-2 border-black-100 border-b pb-2 pl-2")}>
                    Explore by capability
                </p>
                <div className="grid grid-cols-1 gap-2">
                    {SOLUTIONS_LIST.map(({ icon: Icon, title, href, description }) => (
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

export default SolutionsContent;
