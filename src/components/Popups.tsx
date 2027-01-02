"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

// Pop-ups for Projects and Reading. Click a trigger and that content opens in a
// centered box over the page. Close it with the Close button, Esc, or a click
// outside the box.
//
// Built on the native <dialog>: showModal() keeps keyboard focus inside the box,
// handles Esc, and returns focus to the trigger on close. The page behind is
// scroll-locked in globals.css.

export type PopupId = "projects" | "reading";
export type PopupDef = { title: string; content: React.ReactNode };

const OpenPopupContext = createContext<(id: PopupId) => void>(() => {});

export function PopupLayout({
  popups,
  children,
}: {
  popups: Record<PopupId, PopupDef>;
  children: React.ReactNode;
}) {
  const [active, setActive] = useState<PopupId | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  // Only close on a click that both starts and ends outside the box, so dragging
  // a text selection past the edge doesn't dismiss it.
  const pressedOutside = useRef(false);

  useEffect(() => {
    if (active && !dialog.current?.open) dialog.current?.showModal();
  }, [active]);

  const popup = active ? popups[active] : null;
  const close = () => dialog.current?.close();

  return (
    <OpenPopupContext.Provider value={setActive}>
      {children}

      <dialog
        id="popup"
        ref={dialog}
        aria-labelledby="popup-title"
        onClose={() => setActive(null)}
        onMouseDown={(e) => {
          pressedOutside.current = e.target === e.currentTarget;
        }}
        onClick={(e) => {
          // The box fills the dialog, so the dialog itself is only the target
          // when the backdrop is clicked.
          if (pressedOutside.current && e.target === e.currentTarget) close();
        }}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-lg border border-[#e6e4df] bg-[#fcfcfc] p-0 text-foreground shadow-xl transition-[opacity,scale] duration-200 ease-out backdrop:bg-black/40 open:flex open:flex-col motion-reduce:transition-none starting:open:scale-95 starting:open:opacity-0"
      >
        {popup && (
          <>
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-black/10 px-6 py-3">
              <h2 id="popup-title">{popup.title}</h2>
              <button
                type="button"
                onClick={close}
                className="cursor-pointer rounded-md border border-black/15 px-3 py-1 text-sub leading-none hover:border-black/40"
              >
                Close ✕
              </button>
            </div>
            <div className="min-h-0 overflow-y-auto overscroll-contain px-6 pb-6 pt-2">
              {popup.content}
            </div>
          </>
        )}
      </dialog>
    </OpenPopupContext.Provider>
  );
}

export function PopupTrigger({
  id,
  label,
  className,
}: {
  id: PopupId;
  label: string;
  className?: string;
}) {
  const open = useContext(OpenPopupContext);
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-controls="popup"
      onClick={() => open(id)}
      className={className}
    >
      {label}
    </button>
  );
}
