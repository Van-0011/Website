import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BillDemo } from "@/components/bill-demo";
import { EntryDemo } from "@/components/entry-demo";
import { Languages } from "@/components/languages";
import { Beams, Looms, Orders, Wages, Yarns } from "@/components/pieces";
import { RolesDemo } from "@/components/roles-demo";
import { h1, h2, panel, Picture, wrap } from "@/components/ui";
import { areas, type Part } from "@/lib/content";
import shots from "@/lib/shots.json";

type Props = { params: Promise<{ area: string }> };

const parts: Record<Part, ReactNode> = {
  looms: <Looms />,
  entry: <EntryDemo />,
  beams: <Beams />,
  yarn: <Yarns />,
  orders: <Orders />,
  wages: <Wages />,
  bill: <BillDemo />,
  roles: <RolesDemo />,
  languages: <Languages />,
};

export const dynamicParams = false;
export const generateStaticParams = () => areas.map((a) => ({ area: a.slug }));

const find = async ({ params }: Props) => {
  const { area } = await params;
  return areas.findIndex((a) => a.slug === area);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, text } = areas[await find(props)];
  return { title, description: text };
}

export default async function AreaPage(props: Props) {
  const index = await find(props);
  const area = areas[index];
  const next = areas[(index + 1) % areas.length];
  const shown = area.features.filter((f) => f.shot || f.part);
  const listed = area.features.filter((f) => !f.shot && !f.part);
  const id = (name: string) => name.toLowerCase().replaceAll(" ", "-");

  return (
    <div className={`${wrap} pt-10 md:pt-14`}>
      <h1 className={h1}>{area.heading}</h1>
      <p className="mt-5 max-w-[52ch] text-xl text-soft md:text-2xl md:leading-snug">{area.text}</p>

      <div className="mt-12 grid gap-x-16 md:mt-20 lg:grid-cols-[11rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="sticky top-28 self-start max-lg:hidden">
          <ul className="grid gap-1 border-l border-line">
            {[...shown.map((f) => f.name), "Also in VAN"].map((name) => (
              <li key={name}>
                <a href={`#${id(name)}`} className="block py-1.5 pl-5 text-soft transition-colors hover:text-navy">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-20 md:gap-32">
          {shown.map(({ name, text, shot, alt, part }, i) => (
            <section key={name} id={id(name)} className="min-w-0">
              <h2 className={h2}>{name}</h2>
              <p className="mt-4 max-w-[54ch] text-xl text-soft">{text}</p>
              <div className={`mt-8 md:mt-10 ${part === "languages" ? "" : panel}`}>
                {part ? (
                  parts[part]
                ) : (
                  // Never larger than in the program. On a phone wider than the screen, to be read by swiping.
                  <div className="mx-auto overflow-x-auto overflow-y-hidden rounded-2xl [scrollbar-width:none]" style={{ maxWidth: shots[shot!][0] / 2 }}>
                    <Picture shot={shot!} alt={alt!} first={!i} sizes="(min-width: 64rem) 54rem, (min-width: 48rem) 90vw, 150vw" className="max-md:w-[165%] max-md:max-w-none" />
                  </div>
                )}
              </div>
            </section>
          ))}

          <section id="also-in-van">
            <h2 className={h2}>Also in VAN</h2>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {listed.map(({ name, text }) => (
                <div key={name} className="grid gap-x-10 gap-y-1 py-6 md:grid-cols-[1fr_2fr]">
                  <dt className="text-xl font-semibold">{name}</dt>
                  <dd className="max-w-[54ch] text-lg text-soft">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-16 text-lg text-soft">Next</p>
            <Link href={`/${next.slug}`} className={`${h2} mt-1 inline-block text-navy decoration-sky decoration-4 underline-offset-8 hover:underline`}>
              {next.heading}
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
