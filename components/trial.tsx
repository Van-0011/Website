import { steps } from "@/lib/content";
import { trialLink } from "@/lib/site";
import { Cloth, h2, wrap } from "./ui";

export function TrialButton({ className = "bg-navy text-off hover:bg-deep" }: { className?: string }) {
  return (
    <a href={trialLink} target="_blank" rel="noopener" className={`inline-block rounded-full px-6 py-3 font-semibold whitespace-nowrap transition active:scale-[.98] ${className}`}>
      Try free for 30 days
    </a>
  );
}

/** The end of every page. */
export function Trial() {
  return (
    <section className="mt-28 md:mt-40">
      <Cloth className="h-10 md:h-14" />
      <div className="bg-navy text-off">
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-9">
            <h2 className={`${h2} max-w-[14ch]`}>Try VAN in your own factory</h2>
            <div>
              <TrialButton className="bg-off px-8 py-4 text-xl text-navy hover:bg-pale" />
              <p className="mt-4 text-pale">30 days free, without a card. The button opens WhatsApp.</p>
            </div>
          </div>
          <ol className="mt-16 grid gap-x-10 gap-y-9 border-t border-off/25 pt-9 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
            {steps.map(([name, text], i) => (
              <li key={name} className="grid grid-cols-[1.75rem_1fr]">
                <span className="text-lg text-sky">{i + 1}</span>
                <div>
                  <h3 className="text-lg leading-snug font-semibold text-balance">{name}</h3>
                  <p className="mt-1.5 text-pale">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
