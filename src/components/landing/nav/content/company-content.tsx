import { COMPANY_LIST } from "@/lib/nav-content";
import { cn } from "@/lib/utils";
import { ContentLinkCard } from "./shared";

const CompanyContent = () => {
    return (
        <div className="flex w-[350px] flex-col">
            <div className="grid grid-cols-3 gap-3 p-4">
                {COMPANY_LIST.map(({ icon: Icon, iconClassName, title, href, description }) => (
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
