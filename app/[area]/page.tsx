import type { Metadata } from "next";
import Link from "next/link";
import { Languages } from "@/components/languages";
import { h1, h2, large, Picture, swipe, wrap } from "@/components/ui";
import { areas } from "@/lib/content";

type Props = { params: Promise<{ area: string }> };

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

/** Pictures that can be read on a phone as they are. */
const small = (shot?: string) => shot === "entry" || shot === "bring";

export default async function AreaPage(props: Props) {
  const index = await find(props);
  const area = areas[index];
  const next = areas[(index + 1) % areas.length];
  const shown = area.features.filter((f) => f.shot);
  const listed = area.features.filter((f) => !f.shot);

  return (
    <>
      <div className={`${wrap} pt-12 md:pt-20`}>
        <h1 className={`${h1} max-w-[14ch]`}>{area.heading}</h1>
        <p className="mt-6 max-w-[48ch] text-xl text-soft md:text-2xl md:leading-snug">{area.text}</p>
      </div>

      <div className={`${wrap} pt-12 md:pt-16`}>
        {area.slug === "everyone" && <Languages />}
        {shown.map(({ name, text, shot, alt }, i) => (
          <section
            key={name}
            className={`grid items-center gap-x-16 gap-y-8 ${i || area.slug === "everyone" ? "pt-20 md:pt-32" : ""} ${i % 2 ? "lg:grid-cols-[1.7fr_1fr]" : "lg:grid-cols-[1fr_1.7fr]"}`}
          >
            <div className={i % 2 ? "lg:order-2" : ""}>
              <h2 className={h2}>{name}</h2>
              <p className="mt-5 max-w-[40ch] text-xl text-soft">{text}</p>
            </div>
            <div className="linen rounded-[1.75rem] p-4 md:rounded-[2.5rem] md:p-10">
              <div className={`overflow-hidden rounded-2xl ${small(shot) ? "" : swipe}`}>
                <Picture shot={shot!} alt={alt!} first={!i && area.slug !== "everyone"} sizes={`(min-width: 64rem) 46rem, (min-width: 48rem) 90vw, ${small(shot) ? 90 : 150}vw`} className={small(shot) ? "" : large} />
              </div>
            </div>
          </section>
        ))}

        <h2 className="mt-24 text-xl font-semibold md:mt-36">Also in VAN</h2>
        <dl className="mt-6 grid gap-x-10 gap-y-8 border-t border-line pt-8 md:grid-cols-3">
          {listed.map(({ name, text }) => (
            <div key={name}>
              <dt className="text-xl font-semibold">{name}</dt>
              <dd className="mt-2 text-lg text-soft">{text}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-20 text-soft md:mt-28">Next</p>
        <Link href={`/${next.slug}`} className={`${h2} mt-2 inline-block text-navy decoration-sky decoration-4 underline-offset-8 hover:underline`}>
          {next.heading}
        </Link>
      </div>
    </>
  );
}
