"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectOption = {
  value: string;
  label: string;
  /** Rendered before the label, e.g. a flag or avatar. */
  icon?: ReactNode;
};

/** Accepts a plain string list as well as value/label pairs. */
export type SelectOptions = readonly (SelectOption | string)[];

function normalise(options: SelectOptions): SelectOption[] {
  return options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );
}

/**
 * The dropdown from the referral designs: a titled panel whose rows carry a
 * square tick on the right rather than the usual inline check.
 *
 * Built on plain React rather than a popover library, so the dashboard keeps
 * its dependency-light setup. It closes on outside click, Escape and select,
 * and supports arrow-key navigation.
 */
export function SelectDropdown({
  id,
  options,
  value,
  onChange,
  placeholder = "Select",
  title,
  /** Replaces the default pill styling on the trigger. */
  triggerClassName,
  disabled = false,
  align = "start",
}: {
  id?: string;
  options: SelectOptions;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  title?: string;
  triggerClassName?: string;
  disabled?: boolean;
  align?: "start" | "end";
}) {
  const items = normalise(options);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const selected = items.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;

    const onDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (option: SelectOption) => {
    onChange(option.value);
    setOpen(false);
  };

  const onTriggerKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      if (!open) {
        event.preventDefault();
        setActive(Math.max(0, items.findIndex((option) => option.value === value)));
        setOpen(true);
      }
    }
  };

  const onListKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => Math.min(current + 1, items.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => Math.max(current - 1, 0));
    } else if (event.key === "Enter" && items[active]) {
      event.preventDefault();
      choose(items[active]);
    }
  };

  return (
    <div ref={wrapRef} className="relative min-w-0">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-haspopup="listbox"
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={onTriggerKeyDown}
        className={cn(
          "flex h-12 w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-[#E6EDEF] bg-white px-4 text-left text-sm outline-none transition-colors",
          open ? "border-[#156374]" : "hover:border-[#D3E0E4]",
          disabled && "cursor-not-allowed opacity-60",
          triggerClassName,
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          {selected?.icon}
          <span className={cn("truncate", selected ? "text-[#092A31]" : "text-[#94A3B8]")}>
            {selected?.label ?? placeholder}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-[#64748B] transition-transform",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      {open && (
        <div
          id={listId}
          role="listbox"
          tabIndex={-1}
          onKeyDown={onListKeyDown}
          className={cn(
            "absolute top-full z-40 mt-1 max-h-80 w-full min-w-64 overflow-y-auto rounded-xl border border-[#E2EBEF] bg-white p-4 shadow-xl",
            align === "end" ? "right-0" : "left-0",
          )}
        >
          {title && (
            <>
              <p className="text-base font-semibold text-[#092A31]">{title}</p>
              <p className="text-sm text-[#94A3B8]">Select one</p>
            </>
          )}

          <div className={cn(title && "mt-3")}>
            {items.length === 0 && (
              <p className="py-3 text-sm text-[#94A3B8]">Nothing to choose from yet.</p>
            )}

            {items.map((option, index) => {
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => choose(option)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-lg px-1 py-3 text-left transition-colors",
                    index === active && "bg-[#F4F8F9]",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    {option.icon}
                    <span className="truncate text-sm text-[#092A31]">{option.label}</span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-4 shrink-0 items-center justify-center rounded-sm transition-colors",
                      isSelected
                        ? "bg-[#C7F5D8] text-[#1F7A4A]"
                        : "border border-[#DCE5E9] bg-white",
                    )}
                  >
                    {isSelected && <Check className="size-2.5" strokeWidth={3.5} />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
