import Link from "next/link";
import { BeamCalculator } from "@/components/beam-calculator";
import { BillDemo } from "@/components/bill-demo";
import { EntryDemo } from "@/components/entry-demo";
import { Languages } from "@/components/languages";
import { Beams, Looms, Orders, Wages, Yarns } from "@/components/pieces";
import { Questions } from "@/components/questions";
import { RolesDemo } from "@/components/roles-demo";
import { Tour } from "@/components/tour";
import { TrialButton } from "@/components/trial";
import { h1, h2, lead, Machine, panel, Picture, wrap } from "@/components/ui";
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

const stops = [
  { name: "Yarn", title: "See how long your yarn lasts", text: "Every lot, what is left, and how many days it will do. A trader’s yarn is never mixed with your own.", piece: <Yarns /> },
  { name: "Beams", title: "Know before a beam ends", text: "VAN works out how long each beam will last, and shows which one ends first.", piece: <Beams /> },
  { name: "Looms", title: "See which loom stands still, and why", text: "A card for every machine, floor by floor, with its weaver, fabric and beam.", piece: <Looms /> },
  { name: "Orders", title: "Give buyers a real date", text: "What is woven, what is in stock, and a ready date worked out from what the looms make.", piece: <Orders /> },
  { name: "Wages", title: "Wages come from the daily entry", text: "By metre, shift or month, with advances and wage slips.", piece: <Wages /> },
];

const promises = [
  ["Works when the internet stops", "The daily work is kept on the PC and sent when the line is back."],
  ["Bring what you have", "Lists from Excel, Tally or Vyapar. See everything before it is added."],
  ["Your data stays yours", "Save any list for Excel, or a copy of everything with one button."],
];

const link = "font-semibold text-navy underline decoration-sky decoration-2 underline-offset-4 transition-colors hover:decoration-navy";
const gap = "pt-24 md:pt-40";

export default function Home() {
  return (
    <>
      <section className={`${wrap} pt-10 md:pt-14`}>
        <div className="md:text-center">
          <h1 className={`${h1} lg:whitespace-nowrap`}>Know what every loom made today</h1>
          <p className="mt-5 max-w-[50ch] text-xl text-soft md:mx-auto md:text-2xl md:leading-snug">
            VAN is the ERP for weaving factories. Yarn, beams, looms, taka, wages, GST bills and accounts, in one Windows program.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4 text-lg md:justify-center">
            <TrialButton className="bg-navy px-7 py-3.5 text-off hover:bg-deep" />
            <a href="#try" className={link}>
              Try a part of it here
            </a>
          </div>
        </div>
        <div className="mt-10 md:mt-12">
          <Languages />
        </div>
      </section>

      <section className={`${wrap} pt-16 md:pt-24`}>
        <h2 className="text-center text-xl font-semibold">For every machine on your floor</h2>
        <ul className="mt-9 flex flex-wrap justify-center gap-x-2.5 gap-y-8 lg:justify-between lg:px-6">
          {machines.map(([type, name]) => (
            <li key={type} className="grid w-20 content-start justify-items-center gap-3 md:w-28 text-center leading-snug">
              <Machine type={type} />
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section id="try" className={`${wrap} ${gap}`}>
        <h2 className={`${h2} max-w-[18ch]`}>Type the metres and watch the cloth grow</h2>
        <p className={lead}>Five looms are left to enter tonight. Type a number, press Enter, and go on to the next one.</p>
        <div className={`${panel} mt-10 md:mt-14`}>
          <EntryDemo />
        </div>
      </section>

      <section className={`${wrap} ${gap}`}>
        <h2 className={`${h2} max-w-[18ch]`}>Everything between the yarn and the payment</h2>
        <div className="mt-8 md:mt-12">
          <Tour stops={stops} />
        </div>
        <p className="mt-6 text-lg">
          <Link href="/factory" className={link}>
            More about the factory
          </Link>
        </p>
      </section>

      <section className="mt-24 bg-pale md:mt-40">
        <div className={`${wrap} py-20 md:py-28`}>
          <h2 className={h2}>Pick the taka. The bill is made.</h2>
          <p className={lead}>Tap the taka that go to the buyer. VAN adds the GST, CGST and SGST in your state or IGST outside it. Then print it or send it by WhatsApp.</p>
          <div className="@container mt-10 md:mt-14">
            <BillDemo />
          </div>
          <p className="mt-8 text-lg">
            <Link href="/money" className={`${link} decoration-navy/40`}>
              More about the money
            </Link>
          </p>
        </div>
      </section>

      <section className={`${wrap} ${gap}`}>
        <h2 className={h2}>When will your beam end?</h2>
        <BeamCalculator />
      </section>

      <section className="mt-24 bg-[#14171a] text-off md:mt-40">
        <div className={`${wrap} pt-20 md:pt-28`}>
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
            <h2 className={h2}>On the factory TV</h2>
            <p className="max-w-[30ch] text-xl text-ground">The looms in large letters, for everyone on the floor.</p>
          </div>
          <div className="mt-10 overflow-hidden rounded-t-2xl ring-1 ring-off/20 md:mt-14 md:rounded-t-[2rem] md:px-3 md:pt-3">
            <Picture shot="tv" alt="Ten looms in large letters on a television" sizes="(min-width: 84rem) 1240px, 94vw" className="md:rounded-t-[1.4rem]" />
          </div>
        </div>
      </section>

      <section className={`${wrap} ${gap} grid items-center gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.25fr]`}>
        <div>
          <h2 className={h2}>Each person sees their part</h2>
          <p className={lead}>Several people work at once, each with a role.</p>
          <dl className="mt-10 grid gap-6 border-t border-line pt-8">
            {promises.map(([name, text]) => (
              <div key={name}>
                <dt className="text-xl leading-snug font-semibold">{name}</dt>
                <dd className="mt-1 max-w-[44ch] text-lg text-soft">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={panel}>
          <RolesDemo />
        </div>
      </section>

      <section className={`${wrap} ${gap} grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.6fr]`}>
        <div>
          <h2 className={h2}>Questions</h2>
          <p className="mt-5 text-lg">
            <Link href="/questions" className={link}>
              All questions
            </Link>
          </p>
        </div>
        <Questions items={questions.slice(0, 5)} />
      </section>
    </>
  );
}
