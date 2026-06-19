"use client";

import { ChevronsUpDown, X } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface GroupOption {
    heading: string;
    options: { label: string; value: string }[];
}

interface MultiSelectProps {
    className?: string;
    defaultValue?: string[];
    groups: GroupOption[];
    maxVisible?: number; // how many pills to show before "+N more"
    onChange?: (value: string[]) => void;
    placeholder?: string;
    value?: string[];
}

export function MultiSelect({
    groups,
    value,
    defaultValue = [],
    onChange,
    placeholder = "Tools",
    maxVisible = 1,
    className,
}: MultiSelectProps) {
    const [open, setOpen] = React.useState(false);
    const [selected, setSelected] = React.useState<string[]>(defaultValue);
    const [query, setQuery] = React.useState("");

    const currentValue = (value ?? selected) as string[];

    const allOptions = React.useMemo(() => groups.flatMap((g) => g.options), [groups]);

    const toggleValue = (val: string) => {
        const next = currentValue.includes(val) ? currentValue.filter((v) => v !== val) : [...currentValue, val];

        if (!value) {
            setSelected(next);
        }
        onChange?.(next);
    };

    const clearAll = () => {
        if (!value) {
            setSelected([]);
        }
        onChange?.([]);
    };

    const filteredGroups = React.useMemo(() => {
        if (!query.trim()) {
            return groups;
        }
        const q = query.toLowerCase();
        return groups
            .map((g) => ({
                heading: g.heading,
                options: g.options.filter(
                    (o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)
                ),
            }))
            .filter((g) => g.options.length > 0);
    }, [groups, query]);

    const visiblePills = currentValue.slice(0, maxVisible);
    const remainingCount = Math.max(0, currentValue.length - maxVisible);

    // helper to make span behave like a button (keyboard + a11y)
    const makeSpanButtonProps = (onClick: (e: React.MouseEvent) => void, label?: string) => ({
        role: "button" as const,
        tabIndex: 0,
        onClick: (e: React.MouseEvent) => {
            e.stopPropagation();
            onClick(e);
        },
        onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                onClick(e as unknown as React.MouseEvent);
            }
        },
        "aria-label": label ?? undefined,
        className: "p-1 rounded-full hover:bg-gray-100 inline-flex items-center",
    });

    return (
        <div className={cn("w-full", className)}>
            <Popover onOpenChange={setOpen} open={open}>
                <PopoverTrigger asChild>
                    {/* Main control (rounded container) */}
                    <Button
                        aria-expanded={open}
                        className="flex w-full items-center justify-between gap-3 rounded-md px-3 py-2"
                        variant="outline"
                    >
                        {/* Left: pills row (single-line, no wrapping) */}
                        <div className="flex min-w-0 flex-1 items-center gap-2">
                            <div className="flex min-w-0 items-center gap-2 overflow-hidden">
                                {currentValue.length === 0 ? (
                                    <span className="truncate text-muted-foreground">{placeholder}</span>
                                ) : (
                                    <div className="flex min-w-0 items-center gap-2">
                                        {visiblePills.map((val) => {
                                            const item = allOptions.find((o) => o.value === val);
                                            return (
                                                <div
                                                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border bg-white px-3 py-1 text-sm shadow-sm"
                                                    key={val}
                                                >
                                                    <span className="max-w-[120px] truncate">{item?.label ?? val}</span>

                                                    {/* non-button accessible remove control (fixes nested-button issue) */}
                                                    <span
                                                        {...makeSpanButtonProps(
                                                            () => toggleValue(val),
                                                            `Remove ${item?.label ?? val}`
                                                        )}
                                                    >
                                                        <X className="h-3 w-3" />
                                                    </span>
                                                </div>
                                            );
                                        })}

                                        {/* +N more pill (non-button) */}
                                        {remainingCount > 0 && (
                                            <span
                                                {...makeSpanButtonProps(
                                                    () => setOpen(true),
                                                    `Show ${remainingCount} more`
                                                )}
                                                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border bg-white px-3 py-1 text-sm shadow-sm"
                                            >
                                                <span>+{remainingCount} more</span>

                                                {/* small close icon for UX (non-button) */}
                                                <span {...makeSpanButtonProps(() => setOpen(true))} aria-hidden>
                                                    <X className="h-3 w-3" />
                                                </span>
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right: clear + chevron area (fixed so it won't push pills)
                The clear control must also not be a button (to avoid nested <button>). */}
                        <div className="flex flex-shrink-0 items-center gap-2">
                            {currentValue.length > 0 ? (
                                <span
                                    {...makeSpanButtonProps(() => clearAll(), "Clear all")}
                                    className="inline-flex items-center rounded p-1 hover:bg-gray-100"
                                >
                                    <X className="h-4 w-4 opacity-70" />
                                </span>
                            ) : null}

                            <ChevronsUpDown className="h-4 w-4 opacity-60" />
                        </div>
                    </Button>
                </PopoverTrigger>

                {/* Dropdown content */}
                <PopoverContent className="w-full max-w-md p-0">
                    <Command>
                        <CommandInput onValueChange={setQuery} placeholder="Search..." value={query} />

                        <CommandList>
                            <CommandEmpty>No options found.</CommandEmpty>

                            {filteredGroups.map((group) => (
                                <CommandGroup heading={group.heading} key={group.heading}>
                                    {group.options.map((item) => {
                                        const checked = currentValue.includes(item.value);
                                        return (
                                            <CommandItem
                                                className={cn(
                                                    "flex items-center gap-3 px-3 py-2",
                                                    checked ? "bg-gray-50" : "hover:bg-white"
                                                )}
                                                key={item.value}
                                                onSelect={() => toggleValue(item.value)}
                                            >
                                                <label
                                                    className="flex cursor-pointer select-none items-center gap-2"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <input
                                                        checked={checked}
                                                        className="h-4 w-4 rounded border-gray-300"
                                                        onChange={() => toggleValue(item.value)}
                                                        onClick={(e) => e.stopPropagation()}
                                                        type="checkbox"
                                                    />
                                                </label>

                                                <span className="truncate">{item.label}</span>
                                            </CommandItem>
                                        );
                                    })}
                                </CommandGroup>
                            ))}
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    );
}
