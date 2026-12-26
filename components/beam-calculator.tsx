"use client";

import { useState } from "react";
import { beamLife, type LoomInput } from "@/lib/beam";

const boxes: Record<keyof LoomInput, { label: string; max: number }> = {
  rpm: { label: "Loom speed in RPM", max: 3000 },
  pick: { label: "Pick per inch", max: 500 },
  hours: { label: "Hours a day", max: 24 },
  efficiency: { label: "Efficiency in percent", max: 100 },
  beam: { label: "Metres left on the beam", max: 99999 },
};

const metres = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export function BeamCalculator() {
  const [typed, setTyped] = useState({ rpm: "600", pick: "60", hours: "24", efficiency: "85", beam: "2000" });

  const values = Object.fromEntries(
    Object.entries(typed).map(([key, text]) => {
      const value = parseFloat(text);
      return [key, value <= boxes[key as keyof LoomInput].max ? value : NaN];
    }),
  ) as LoomInput;
  const life = beamLife(values);
  const days = life && Math.round(life.days);

  const box = (key: keyof LoomInput) => (
    <input
      type="number"
      inputMode="decimal"
      min={1}
      max={boxes[key].max}
      aria-label={boxes[key].label}
      value={typed[key]}
      onChange={(event) => setTyped({ ...typed, [key]: event.target.value })}
      className="mx-1 w-[3.4em] border-b-2 border-sky bg-transparent text-center leading-snug font-semibold text-navy [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
    />
  );

  return (
    <div className="mt-10 grid items-center gap-x-20 gap-y-12 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <p className="max-w-[36ch] text-2xl leading-[1.9] md:text-[1.9rem] md:leading-[1.9]">
          My loom runs at {box("rpm")} RPM with {box("pick")} pick per inch, {box("hours")} hours a day at{" "}
          {box("efficiency")} % efficiency. The beam has {box("beam")} metres left.
        </p>
        <p className="mt-6 max-w-[52ch] text-soft">Change the numbers to your own loom. Shrinkage is not counted. VAN does this for every loom.</p>
      </div>
      <div className="linen rounded-[1.75rem] p-7 md:rounded-[2.5rem] md:p-12">
        {/* The beam gets thinner as it empties, as in the program. */}
        <div aria-hidden className="mb-8 flex h-20 items-center">
          <span className="h-20 w-4 shrink-0 rounded-md bg-navy" />
          <span className="weave-twill grow transition-[height] duration-500 ease-out" style={{ height: `${8 + 56 * Math.min(1, (values.beam || 0) / 3000)}px` }} />
          <span className="h-20 w-4 shrink-0 rounded-md bg-navy" />
        </div>
        <div aria-live="polite">
          {life ? (
            <>
              <p className="title text-[clamp(2rem,3.6vw,3.25rem)]">
                {days ? `It ends in about ${metres.format(days)} ${days === 1 ? "day" : "days"}` : "It ends today"}
              </p>
              <p className="mt-3 text-lg text-soft">The loom makes about {metres.format(life.metresPerDay)} metres a day.</p>
            </>
          ) : (
            <p className="text-2xl font-semibold">Fill every box with a number that a loom can have.</p>
          )}
        </div>
      </div>
    </div>
  );
}
