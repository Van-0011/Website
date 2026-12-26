import type { Metadata } from "next";
import { Steps } from "@/components/steps";
import { TrialButton } from "@/components/trial";
import { h1, h2, wrap } from "@/components/ui";

export const metadata: Metadata = {
  title: "Price",
  description: "The first 30 days of VAN are free, without a card. After that VAN is paid by the month or by the year.",
};

const included = ["Yarn, beams, looms, taka and wages", "Orders, GST bills and accounts", "English, Gujarati and Hindi", "Several people at once, each with a role"];

export default function PricePage() {
  return (
    <div className={`${wrap} pt-12 md:pt-20`}>
      <h1 className={`${h1} max-w-[13ch]`}>Try it first. Pay later.</h1>
      <div className="mt-12 grid gap-5 md:mt-16 md:gap-8 lg:grid-cols-2">
        <section className="linen rounded-[1.75rem] p-7 md:rounded-[2.5rem] md:p-12">
          <h2 className={h2}>30 days free</h2>
          <p className="mt-4 text-xl text-soft">You do not need a card.</p>
          <ul className="mt-8 space-y-3 text-lg">
            {included.map((line) => (
              <li key={line} className="flex gap-3">
                <svg viewBox="0 0 16 16" aria-hidden className="mt-1.5 size-4 shrink-0 fill-none stroke-navy stroke-[2.4] [stroke-linecap:round] [stroke-linejoin:round]">
                  <path d="m3 8.5 3.2 3.2L13 5" />
                </svg>
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-10">
            <TrialButton />
          </p>
        </section>
        <section className="rounded-[1.75rem] bg-pale p-7 md:rounded-[2.5rem] md:p-12">
          <h2 className={h2}>Then by the month or by the year</h2>
          <p className="mt-4 max-w-[40ch] text-xl text-soft">Ask us for the price on WhatsApp.</p>
          <p className="mt-8 max-w-[44ch] text-lg">When the time is over, you have 7 more days to pay. After that you can still read everything, but you cannot add anything new.</p>
        </section>
      </div>
      <h2 className={`${h2} mt-24 mb-12 md:mt-40`}>Start in four steps</h2>
      <Steps />
    </div>
  );
}
