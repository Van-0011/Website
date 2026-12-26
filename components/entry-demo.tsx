"use client";

import { useState } from "react";
import { Art, Bar, card, chip, Icon, type Weave } from "./pieces";

const TARGET = 30;
const DONE = 1388;
const DAY = 1885;
const cloth: [string, Weave, number][] = [
  ["60g Georgette", "crepe", 970],
  ["Satin", "satin", 190],
  ["Dobby Twill", "twill", 160],
  ["Jacquard Butta", "jacquard", 68],
];
const left = [
  { no: 21, last: 21.6 },
  { no: 22, last: 28.5 },
  { no: 23, last: 24.9 },
  { no: 24, last: 26.2 },
  { no: 25, last: 27 },
];
const well = "bg-[#ebeff1] hover:bg-pale";
const show = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 1 });

/** The daily entry with the Today page beside it. What is typed is woven. */
export function EntryDemo() {
  const [entered, setEntered] = useState<number[]>([]);
  const [text, setText] = useState("28.4");
  const [wrong, setWrong] = useState(false);

  const loom = left[entered.length];
  const typed = parseFloat(text.replace(",", ".")) || 0;
  const voile = entered.reduce((sum, metres) => sum + metres, 0);
  const total = DONE + voile;

  const save = (metres: number) => {
    setEntered([...entered, metres]);
    setText("");
    setWrong(false);
  };
  const step = (by: number) => setText(String(Math.max(0, Math.round((typed + by) * 10) / 10)));

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @4xl:grid-cols-[1.05fr_1fr]">
      {loom ? (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (typed > 0 && typed < 100) save(typed);
            else setWrong(true);
          }}
          className={`${card} md:p-7`}
        >
          <div className="flex items-center gap-3">
            <Art type="power" className="bg-off [&_.f]:fill-sky" />
            <span className="mr-auto leading-snug">
              <b className="block text-xl font-semibold">Loom {loom.no}</b>
              <span className="text-soft">Power loom, Cotton Voile</span>
            </span>
            <span className="text-right text-sm leading-snug text-soft">
              Weaver
              <b className="block text-base font-semibold text-ink">Rafiq</b>
            </span>
          </div>
          <div className="mt-6 flex items-center justify-center gap-3 md:gap-5">
            <button type="button" aria-label="One metre less" onClick={() => step(-1)} className={`grid size-13 shrink-0 cursor-pointer place-items-center rounded-full transition-colors ${well}`}>
              <Icon name="minus" />
            </button>
            <label className="grid min-w-0 max-w-52 flex-1 cursor-text justify-items-center rounded-3xl py-3 ring-2 ring-navy outline-4 outline-offset-2 outline-sky/50 transition-[outline-color] focus-within:outline-sky">
              <input
                value={text}
                onChange={(event) => {
                  setText(event.target.value);
                  setWrong(false);
                }}
                inputMode="decimal"
                enterKeyHint="next"
                autoComplete="off"
                aria-label={`Metres of loom ${loom.no}`}
                aria-describedby="entry-note"
                aria-invalid={wrong}
                placeholder="0"
                className="w-full bg-transparent text-center text-5xl leading-tight font-medium caret-navy outline-none placeholder:text-soft/50"
              />
              <span className="text-soft">metres</span>
            </label>
            <button type="button" aria-label="One metre more" onClick={() => step(1)} className={`grid size-13 shrink-0 cursor-pointer place-items-center rounded-full transition-colors ${well}`}>
              <Icon name="plus" />
            </button>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-[.95rem]">
            <button type="button" onClick={() => setText(String(loom.last))} className={`${chip} ${well}`}>
              Same as yesterday, {loom.last} m
            </button>
            <button type="button" onClick={() => setText(String(TARGET))} className={`${chip} ${well}`}>
              Full target, {TARGET} m
            </button>
            <button type="button" onClick={() => save(0)} className={`${chip} ${well}`}>
              Did not run
            </button>
          </div>
          <div className="mt-6">
            <Bar share={typed / TARGET} className="h-3" />
            <p id="entry-note" aria-live="polite" className={`mt-2 ${wrong ? "font-semibold text-[#b3372f]" : "text-soft"}`}>
              {wrong ? "Type how many metres this loom made, below 100." : `${Math.round((typed / TARGET) * 100)}% of ${TARGET} m target`}
            </p>
          </div>
          <button className="mt-5 flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-navy px-6 py-3.5 text-lg font-semibold text-off transition-colors hover:bg-deep">
            Save and next
            <kbd className="rounded-md bg-off/20 px-2 font-sans text-sm font-medium max-md:hidden">Enter</kbd>
          </button>
        </form>
      ) : (
        <div className={`${card} flex flex-col items-start justify-center md:p-10`} role="status">
          <span className="grid size-13 place-items-center rounded-full bg-sky">
            <Icon name="check" className="size-7" />
          </span>
          <p className="title mt-6 text-4xl">The shift is entered</p>
          <p className="mt-3 max-w-[32ch] text-lg text-soft">{show(total)} metres today. The owner sees it on the Today page.</p>
          <button type="button" onClick={() => setEntered([])} className={`${chip} mt-6 font-semibold ${well}`}>
            Enter it again
          </button>
        </div>
      )}

      <div className="grid min-w-0 gap-4">
        <section aria-label="Today's cloth" className={`${card} md:p-7`}>
          <h4 className="text-lg font-semibold">Today’s cloth</h4>
          <div className="mt-2 flex items-end justify-between tabular-nums">
            <span className="text-5xl leading-none font-medium tracking-tight">
              {show(total)} <small className="text-xl font-normal tracking-normal text-soft">m</small>
            </span>
            <span className="text-right leading-snug text-soft">
              <b className="block text-2xl font-medium text-ink">{Math.round((total / DAY) * 100)}%</b>
              of {show(DAY)} m
            </span>
          </div>
          <div aria-hidden className="mt-5 flex h-14 items-center [--weave:16px]">
            <span className="h-14 w-3 shrink-0 rounded-[4px] bg-navy" />
            <span className="flex h-10 grow overflow-hidden rounded-r-md bg-line">
              {[...cloth, ["Cotton Voile", "plain", voile] as const].map(([name, weave, metres]) => (
                <span key={name} className={`h-full shrink-0 transition-[width] duration-700 ease-out weave-${weave}`} style={{ width: `${(metres / DAY) * 100}%` }} />
              ))}
              <span className="w-1 bg-ink" />
            </span>
          </div>
          <p className="mt-4 text-soft" aria-live="polite">
            {loom ? `${left.length - entered.length} looms are not entered yet` : "Every loom is entered"}
          </p>
        </section>

        <section aria-label="Second floor" className={`${card} md:p-7`}>
          <h4 className="flex justify-between text-lg font-semibold">
            Second floor <span className="font-normal text-soft">{show(voile)} m</span>
          </h4>
          <ul className="mt-4 grid grid-cols-5 gap-2 md:gap-3">
            {left.map(({ no }, i) => {
              const made = entered[i];
              const look = made ? "bg-sky" : made === 0 ? "bg-ink text-off" : i === entered.length ? "ring-2 ring-navy ring-inset" : "border-[1.5px] border-dashed border-soft/60";
              return (
                <li key={no} className={`grid h-16 place-content-center rounded-2xl text-center leading-tight transition-colors ${look}`}>
                  <b className="font-semibold">{no}</b>
                  <span className="text-sm">{made === undefined ? <span className="sr-only">not entered</span> : made ? show(made) : "off"}</span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
