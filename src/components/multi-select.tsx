"use client";

import * as React from "react";
import { X, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Command,
  CommandList,
  CommandItem,
  CommandGroup,
  CommandInput,
  CommandEmpty,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";

interface GroupOption {
  heading: string;
  options: { label: string; value: string }[];
}

interface MultiSelectProps {
  groups: GroupOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  maxVisible?: number; // how many pills to show before "+N more"
  className?: string;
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

  const allOptions = React.useMemo(
    () => groups.flatMap((g) => g.options),
    [groups]
  );

  const toggleValue = (val: string) => {
    const next = currentValue.includes(val)
      ? currentValue.filter((v) => v !== val)
      : [...currentValue, val];

    if (!value) setSelected(next);
    onChange?.(next);
  };

  const clearAll = () => {
    if (!value) setSelected([]);
    onChange?.([]);
  };

  const filteredGroups = React.useMemo(() => {
    if (!query.trim()) return groups;
    const q = query.toLowerCase();
    return groups
      .map((g) => ({
        heading: g.heading,
        options: g.options.filter(
          (o) =>
            o.label.toLowerCase().includes(q) ||
            o.value.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.options.length > 0);
  }, [groups, query]);

  const visiblePills = currentValue.slice(0, maxVisible);
  const remainingCount = Math.max(0, currentValue.length - maxVisible);

  // helper to make span behave like a button (keyboard + a11y)
  const makeSpanButtonProps = (
    onClick: (e: React.MouseEvent) => void,
    label?: string
  ) => ({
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
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          {/* Main control (rounded container) */}
          <Button
            variant="outline"
            className="w-full px-3 py-2 rounded-md flex items-center justify-between gap-3"
            aria-expanded={open}
          >
            {/* Left: pills row (single-line, no wrapping) */}
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <div className="flex gap-2 items-center min-w-0 overflow-hidden">
                {currentValue.length === 0 ? (
                  <span className="text-muted-foreground truncate">
                    {placeholder}
                  </span>
                ) : (
                  <div className="flex gap-2 items-center min-w-0">
                    {visiblePills.map((val) => {
                      const item = allOptions.find((o) => o.value === val);
                      return (
                        <div
                          key={val}
                          className="inline-flex items-center gap-2 bg-white border shadow-sm rounded-full px-3 py-1 text-sm whitespace-nowrap"
                        >
                          <span className="truncate max-w-[120px]">
                            {item?.label ?? val}
                          </span>

                          {/* non-button accessible remove control (fixes nested-button issue) */}
                          <span
                            {...makeSpanButtonProps(
                              () => toggleValue(val),
                              `Remove ${item?.label ?? val}`
                            )}
                          >
                            <X className="w-3 h-3" />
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
                        className="inline-flex items-center gap-2 bg-white border shadow-sm rounded-full px-3 py-1 text-sm whitespace-nowrap"
                      >
                        <span>+{remainingCount} more</span>

                        {/* small close icon for UX (non-button) */}
                        <span
                          {...makeSpanButtonProps(() => setOpen(true))}
                          aria-hidden
                        >
                          <X className="w-3 h-3" />
                        </span>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right: clear + chevron area (fixed so it won't push pills)
                The clear control must also not be a button (to avoid nested <button>). */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {currentValue.length > 0 ? (
                <span
                  {...makeSpanButtonProps(() => clearAll(), "Clear all")}
                  className="p-1 rounded hover:bg-gray-100 inline-flex items-center"
                >
                  <X className="w-4 h-4 opacity-70" />
                </span>
              ) : null}

              <ChevronsUpDown className="w-4 h-4 opacity-60" />
            </div>
          </Button>
        </PopoverTrigger>

        {/* Dropdown content */}
        <PopoverContent className="w-full max-w-md p-0">
          <Command>
            <CommandInput
              placeholder="Search..."
              value={query}
              onValueChange={setQuery}
            />

            <CommandList>
              <CommandEmpty>No options found.</CommandEmpty>

              {filteredGroups.map((group) => (
                <CommandGroup key={group.heading} heading={group.heading}>
                  {group.options.map((item) => {
                    const checked = currentValue.includes(item.value);
                    return (
                      <CommandItem
                        key={item.value}
                        onSelect={() => toggleValue(item.value)}
                        className={cn(
                          "flex items-center gap-3 py-2 px-3",
                          checked ? "bg-gray-50" : "hover:bg-white"
                        )}
                      >
                        <label
                          className="flex items-center gap-2 cursor-pointer select-none"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleValue(item.value)}
                            onClick={(e) => e.stopPropagation()}
                            className="h-4 w-4 rounded border-gray-300"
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
