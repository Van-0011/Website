import Link from "next/link";
import { BeamCalculator } from "@/components/beam-calculator";
import { Languages } from "@/components/languages";
import { Questions } from "@/components/questions";
import { Steps } from "@/components/steps";
import { TrialButton } from "@/components/trial";
import { h1, h2, h3, large, Machine, Picture, type Shot, swipe, wrap } from "@/components/ui";
import { questions } from "@/lib/content";

const machines = [
  ["water", "Water jet"],
  ["air", "Air jet"],
  ["rapier", "Rapier"],
  ["jacquard", "Jacquard"],
  ["power", "Power loom"],
  ["warping", "Warping"],
  ["tfo", "Twisting (TFO)"],
] as const;

const promises = [
  ["Works when the internet stops", "The daily work is kept on the PC and sent when the line is back."],
  ["Each person sees their part", "A supervisor enters the work and never sees rates, wages or accounts."],
  ["Bring what you have", "Lists from Excel, Tally or Vyapar. See everything before it is added."],
  ["Your data stays yours", "One button saves a copy of everything."],
];

const link = "font-semibold text-navy underline decoration-sky decoration-2 underline-offset-4 hover:decoration-navy";

/** Words above, the program below, running out of the panel at the bottom. */
function Panel({ title, text, shot, alt, small }: { title: string; text: string; shot: Shot; alt: string; small?: boolean }) {
  return (
    <article className="linen flex flex-col overflow-hidden rounded-[1.75rem] md:rounded-[2.5rem]">
      <div className="p-7 pb-8 md:p-10">
        <h3 className={h3}>{title}</h3>
        <p className="mt-3 max-w-[40ch] text-lg text-soft">{text}</p>
      </div>
      <div className={`mt-auto max-h-[27rem] overflow-hidden px-4 md:px-10 ${small ? "" : swipe}`}>
        <Picture shot={shot} alt={alt} sizes={`(min-width: 64rem) 36rem, (min-width: 48rem) 90vw, ${small ? 90 : 150}vw`} className={small ? "" : large} />
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <section className={`${wrap} pt-12 md:pt-20`}>
        <div className="mx-auto max-w-[60rem] md:text-center">
          <h1 className={h1}>Know what every loom made today</h1>
          <p className="mt-6 max-w-[46ch] text-xl text-soft md:mx-auto md:text-2xl md:leading-snug">
            VAN is the ERP for weaving factories. Yarn, beams, looms, taka, wages, GST bills and accounts, in one Windows program.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-lg md:justify-center">
            <TrialButton className="bg-navy px-7 py-3.5 text-off hover:bg-deep" />
            <a href="#program" className={link}>
              See what it does
            </a>
          </div>
        </div>
        <div className="mt-12 md:mt-16">
          <Languages />
        </div>
      </section>

      <section className={`${wrap} pt-20 md:pt-28`}>
        <h2 className="text-center text-xl font-semibold">For every machine on your floor</h2>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-2.5 gap-y-8 md:gap-x-10 lg:justify-between">
          {machines.map(([type, name]) => (
            <li key={type} className="grid w-20 justify-items-center gap-3 text-center leading-snug">
              <Machine type={type} />
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section id="program" className={`${wrap} pt-24 md:pt-40`}>
        <h2 className={`${h2} max-w-[16ch]`}>From the first yarn to the last payment</h2>
        <div className="mt-12 grid gap-5 md:mt-16 md:gap-8 lg:grid-cols-2">
          <article className="linen grid overflow-hidden rounded-[1.75rem] md:rounded-[2.5rem] lg:col-span-2 lg:grid-cols-[1fr_2fr] lg:items-center">
            <div className="p-7 md:p-10 lg:pr-4">
              <h3 className={h3}>See every loom, floor by floor</h3>
              <p className="mt-3 max-w-[40ch] text-lg text-soft">Metres, weaver, fabric, time lost and how long the beam lasts. You see at once which loom stands still, and why.</p>
              <p className="mt-6">
                <Link href="/factory" className={link}>
                  More about the factory
                </Link>
              </p>
            </div>
            <div className={`overflow-hidden pl-4 md:pl-10 lg:py-10 lg:pl-0 ${swipe}`}>
              <Picture shot="machines" alt="Cards of six looms with metres, target, weaver, fabric and beam left" sizes="(min-width: 64rem) 60rem, 170vw" className="max-w-none max-lg:w-[170%] lg:w-[118%]" />
            </div>
          </article>

          <Panel title="Type the metres, press Enter" text="The daily entry goes from loom to loom. The next morning’s register is ready tonight." shot="entry" alt="Entering 28.4 metres for loom 23" small />
          <Panel title="Know before a beam ends" text="VAN works out how long each beam will last, and shows which one ends first." shot="beams" alt="Beams that are ready, on looms and being made" />
          <Panel title="See how long your yarn lasts" text="Every lot, what is left, and how many days it will do." shot="yarn" alt="Four yarns with kilos and days left" />
          <Panel title="Give buyers a real date" text="The ready date is worked out from what the looms make." shot="orders" alt="Four orders: late, ready to send, will be late and on time" />

          <article className="grid overflow-hidden rounded-[1.75rem] bg-pale md:rounded-[2.5rem] lg:col-span-2 lg:grid-cols-2 lg:items-center">
            <div className="p-7 md:p-10 lg:p-16">
              <h3 className={h2}>Pick the taka. The bill is made.</h3>
              <p className="mt-5 max-w-[42ch] text-xl text-soft">CGST, SGST or IGST, HSN and challans. Send it by WhatsApp, and stock and accounts follow.</p>
              <p className="mt-7">
                <Link href="/money" className={link}>
                  More about the money
                </Link>
              </p>
            </div>
            <div className="max-h-[36rem] overflow-hidden px-4 md:px-10 lg:pt-14 lg:pl-0">
              <div className={`overflow-hidden rounded-3xl ${swipe}`}>
                <Picture shot="bill" alt="A GST bill with the buttons Print, Save as PDF and WhatsApp" sizes="(min-width: 64rem) 38rem, (min-width: 48rem) 90vw, 150vw" className={large} />
              </div>
            </div>
          </article>

          <Panel title="Every taka has its number" text="Metres, grade and fault, with stickers to print." shot="fabric" alt="Taka in stock, sorted by fabric" />
          <Panel title="Wages without a long evening" text="They come from the daily entry, by metre, shift or month." shot="wages" alt="Wages of the weavers for half a month" />
        </div>
      </section>

      <section className={`${wrap} pt-24 md:pt-40`}>
        <h2 className={h2}>When will your beam end?</h2>
        <BeamCalculator />
      </section>

      <section className="mt-24 bg-[#14171a] text-off md:mt-40">
        <div className={`${wrap} grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.7fr]`}>
          <div>
            <h2 className={h2}>On the factory TV</h2>
            <p className="mt-5 max-w-[34ch] text-xl text-ground">The looms in large letters, for everyone on the floor.</p>
          </div>
          <Picture shot="tv" alt="Ten looms in large letters on a television" sizes="(min-width: 64rem) 50rem, 90vw" className="rounded-2xl ring-1 ring-off/15" />
        </div>
      </section>

      <section className={`${wrap} pt-24 md:pt-40`}>
        <h2 className={`${h2} max-w-[18ch]`}>Made for a real factory day</h2>
        <dl className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {promises.map(([name, text]) => (
            <div key={name}>
              <dt className="text-xl leading-snug font-semibold">{name}</dt>
              <dd className="mt-2 text-lg text-soft">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${wrap} pt-24 md:pt-40`}>
        <h2 className={`${h2} max-w-[16ch]`}>Start in four steps</h2>
        <div className="mt-12">
          <Steps />
        </div>
      </section>

      <section className={`${wrap} grid gap-x-20 gap-y-10 pt-24 md:pt-40 lg:grid-cols-[1fr_1.6fr]`}>
        <div>
          <h2 className={h2}>Questions</h2>
          <p className="mt-5">
            <Link href="/questions" className={link}>
              All questions
            </Link>
          </p>
        </div>
        <Questions items={questions.slice(0, 4)} />
      </section>
    </>
  );
}
