"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

const PANEL_WIDTH = 256; // w-64
const GAP = 4;
/** Rough height used only to decide whether to open upward. */
const ESTIMATED_HEIGHT = 300;

type Position = { top: number; left: number; openUp: boolean };

/**
 * The ⋯ menu on a table row.
 *
 * The panel is rendered through a portal and positioned from the trigger's
 * own rectangle. Tables here sit inside `overflow-x-auto`, and a container
 * that scrolls on one axis clips the other too — an absolutely positioned
 * panel would be cut off and would stretch the row's scroll area. Anchoring
 * to the trigger avoids that, and the menu closes on scroll so it can never
 * drift away from the button it belongs to.
 */
export function RowMenu({
  label,
  children,
}: {
  label: string;
  /** Receives a `close` callback for the items to call when chosen. */
  children: (close: () => void) => ReactNode;
}) {
  const [position, setPosition] = useState<Position | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const open = position !== null;
  const close = () => setPosition(null);

  const toggle = () => {
    if (open) {
      close();
      return;
    }
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const openUp = rect.bottom + ESTIMATED_HEIGHT > window.innerHeight && rect.top > ESTIMATED_HEIGHT;

    setPosition({
      top: openUp ? rect.top - GAP : rect.bottom + GAP,
      left: Math.max(GAP, rect.right - PANEL_WIDTH),
      openUp,
    });
  };

  useEffect(() => {
    if (!open) return;

    const onDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    // Closing beats trying to follow the page as it moves.
    const onScroll = () => close();

    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [open]);

  return (
    <div className="flex justify-end">
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={toggle}
        className="flex size-8 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F6]"
      >
        <span className="text-lg leading-none" aria-hidden>
          ⋯
        </span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={panelRef}
            role="menu"
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              width: PANEL_WIDTH,
              transform: position.openUp ? "translateY(-100%)" : undefined,
            }}
            className="z-[80] overflow-hidden rounded-xl border border-[#EEF2F6] bg-white py-2 shadow-xl"
          >
            {children(close)}
          </div>,
          document.body,
        )}
    </div>
  );
}
