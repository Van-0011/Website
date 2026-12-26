import { trialLink } from "@/lib/site";
import { Cloth, h2, wrap } from "./ui";

export function TrialButton({ className = "bg-navy text-off hover:bg-deep" }: { className?: string }) {
  return (
    <a href={trialLink} target="_blank" rel="noopener" className={`inline-block rounded-full px-6 py-3 font-semibold whitespace-nowrap transition-colors ${className}`}>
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
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-16 gap-y-10 py-20 md:py-28`}>
          <h2 className={`${h2} max-w-[15ch]`}>Try VAN in your own factory</h2>
          <div>
            <TrialButton className="bg-off px-8 py-4 text-xl text-navy hover:bg-pale" />
            <p className="mt-4 text-pale">30 days free. You do not need a card. The button opens WhatsApp.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
