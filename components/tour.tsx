"use client";

import { type ReactNode, useRef, useState } from "react";
import { h3 } from "./ui";

/** One part of the program at a time. All of them lie in the same place, so that the page never jumps. */
export function Tour({ stops }: { stops: { name: string; title: string; text: string; piece: ReactNode }[] }) {
  const [open, setOpen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (to: number) => {
    const next = (to + stops.length) % stops.length;
    setOpen(next);
    tabs.current[next]?.focus();
  };
  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0">
        <div role="tablist" aria-label="Parts of VAN" className="flex w-max gap-1 rounded-full bg-[#ebeff1] p-1">
          {stops.map(({ name }, i) => (
            <button
              key={name}
              ref={(tab) => void (tabs.current[i] = tab)}
              type="button"
              role="tab"
              id={`tab-${i}`}
              aria-controls={`stop-${i}`}
              aria-selected={i === open}
              tabIndex={i === open ? 0 : -1}
              onClick={() => setOpen(i)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") go(i + 1);
                if (event.key === "ArrowLeft") go(i - 1);
              }}
              className="cursor-pointer rounded-full px-5 py-2.5 text-lg leading-snug transition-colors hover:bg-pale aria-selected:bg-navy aria-selected:text-off md:px-7"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="linen mt-5 grid overflow-hidden rounded-[1.75rem] md:mt-8 md:rounded-[2.5rem]">
        {stops.map(({ name, title, text, piece }, i) => (
          <div
            key={name}
            role="tabpanel"
            id={`stop-${i}`}
            aria-labelledby={`tab-${i}`}
            className={`col-start-1 row-start-1 grid content-start gap-x-14 gap-y-8 p-5 transition-opacity duration-300 md:p-10 lg:grid-cols-[1fr_2fr] lg:content-center lg:p-14 ${i === open ? "" : "invisible opacity-0 [transition:none]"}`}
          >
            <div className="max-lg:px-1 max-lg:pt-1">
              <h3 className={h3}>{title}</h3>
              <p className="mt-3 max-w-[36ch] text-lg text-soft">{text}</p>
            </div>
            <div className="@container">{piece}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
