"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

// Split view for the side panels (Projects, Reading). Hover or click a trigger
// and the page slides to the left half while that panel opens in the right
// half. Close it (Close button, Esc, or moving the cursor off the panel) and the
// page slides back to the middle.
//
// Closing by mouse: once the cursor has been over the panel, moving it off the
// panel closes it. Leaving the trigger does not close it right away, because
// the cursor has to travel across to the right half first; it only closes if the
// cursor hasn't reached the panel after a short grace period (an accidental
// hover). Moving the cursor out of the browser window doesn't count as leaving.
// On screens narrower than `md` there is no room for two halves, so the panel
// covers the whole screen instead and the page doesn't move.
//
// Moving from one trigger to another while a panel is open just swaps the
// panel's content.

export type PanelId = "projects" | "reading";
export type PanelDef = { title: string; content: React.ReactNode };

const LEAVE_PANEL_DELAY_MS = 200;
const REACH_PANEL_GRACE_MS = 1500;

type Ctx = {
  active: PanelId | null;
  show: (id: PanelId) => void;
  triggerEnter: (id: PanelId) => void;
  triggerLeave: () => void;
};
const SplitContext = createContext<Ctx>({
  active: null,
  show: () => {},
  triggerEnter: () => {},
  triggerLeave: () => {},
});

export function SplitLayout({
  panels,
  children,
}: {
  panels: Record<PanelId, PanelDef>;
  children: React.ReactNode;
}) {
  const [active, setActive] = useState<PanelId | null>(null);
  // Keep the last panel's content on screen while the panel slides out.
  const [shown, setShown] = useState<PanelId>("projects");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inPanel = useRef(false);
  const open = active !== null;
  // Projects opens on the left half (page slides right); Reading on the right.
  const left = shown === "projects";

  const cancelTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const closeAfter = (ms: number) => {
    cancelTimer();
    timer.current = setTimeout(() => setActive(null), ms);
  };
  const close = () => {
    cancelTimer();
    inPanel.current = false;
    setActive(null);
  };
  const show = (id: PanelId) => {
    cancelTimer();
    setShown(id);
    setActive(id);
  };

  useEffect(() => cancelTimer, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const panel = panels[shown];

  return (
    <SplitContext.Provider
      value={{
        active,
        show,
        triggerEnter: show,
        triggerLeave: () => {
          // Give the cursor time to travel to the panel; if it never gets there,
          // treat it as an accidental hover and put the page back.
          if (!inPanel.current) closeAfter(REACH_PANEL_GRACE_MS);
        },
      }}
    >
      {/* Reserving the right half as padding makes the page's own centered
          column re-center itself in the left half, and it animates. */}
      <div
        className={`transition-[padding] duration-300 ease-out motion-reduce:transition-none ${
          open ? (left ? "md:pl-[50vw]" : "md:pr-[50vw]") : ""
        }`}
      >
        {children}
      </div>

      <aside
        id="side-panel"
        aria-label={panel.title}
        aria-hidden={!open}
        onMouseEnter={() => {
          inPanel.current = true;
          cancelTimer();
        }}
        onMouseLeave={(e) => {
          inPanel.current = false;
          // relatedTarget is null when the cursor leaves the browser window.
          if (e.relatedTarget) closeAfter(LEAVE_PANEL_DELAY_MS);
        }}
        className={`fixed inset-y-0 z-20 w-full overflow-y-auto overscroll-contain ${
          left ? "left-0 border-r" : "right-0 border-l"
        } border-[#e6e4df] bg-[#fcfcfc] px-6 pb-8 transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none md:w-1/2 ${
          open
            ? "visible translate-x-0"
            : left
              ? "invisible -translate-x-full"
              : "invisible translate-x-full"
        }`}
      >
        <div className="sticky top-0 z-10 -mx-6 mb-2 flex items-center justify-between gap-4 border-b border-black/10 bg-[#fcfcfc] px-6 py-3">
          <span>{panel.title}</span>
          <button
            type="button"
            onClick={close}
            tabIndex={open ? 0 : -1}
            className="cursor-pointer rounded-md border border-black/15 px-3 py-1 text-sub leading-none hover:border-black/40"
          >
            Close ✕
          </button>
        </div>
        {panel.content}
      </aside>
    </SplitContext.Provider>
  );
}

export function PanelTrigger({
  id,
  label,
  className,
}: {
  id: PanelId;
  label: string;
  className?: string;
}) {
  const { active, show, triggerEnter, triggerLeave } = useContext(SplitContext);
  return (
    <button
      type="button"
      aria-expanded={active === id}
      aria-controls="side-panel"
      onMouseEnter={() => triggerEnter(id)}
      onMouseLeave={triggerLeave}
      onClick={() => show(id)}
      className={className}
    >
      {label}
    </button>
  );
}
