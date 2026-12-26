import { ICONS, MACHINE_ART } from "@/lib/machine-art";

/* Parts of the program, drawn as it draws them, so that they are sharp and fit on a phone. */

export type Weave = "crepe" | "satin" | "twill" | "jacquard" | "plain";

export const card = "rounded-3xl bg-off p-5 shadow-[0_1px_3px_#282b3024]";
export const chip = "cursor-pointer rounded-full px-4 py-2 leading-snug transition-colors active:scale-[.98]";

const tones = {
  pale: "bg-pale text-ink",
  sky: "bg-sky text-ink",
  amber: "bg-[#f0b95a] text-ink",
  red: "bg-[#b3372f] text-off",
};

function Tag({ tone, children }: { tone: keyof typeof tones; children: React.ReactNode }) {
  return <span className={`rounded-full px-3 py-0.5 text-sm font-semibold whitespace-nowrap ${tones[tone]}`}>{children}</span>;
}

export function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  const { line, fill } = ICONS[name];
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={`shrink-0 fill-none stroke-current stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}>
      {fill && <path d={fill} className="fill-sky stroke-none" />}
      <path d={line} />
    </svg>
  );
}

export function Art({ type, className = "bg-sky [&_.f]:fill-off/80" }: { type: keyof typeof MACHINE_ART; className?: string }) {
  return (
    <span className={`grid h-13 w-16 shrink-0 place-items-center rounded-2xl ring-1 ring-ink/15 ${className}`}>
      <svg
        viewBox="0 0 64 48"
        aria-hidden
        className="w-12 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] [&_.f]:stroke-none [&_.thin]:stroke-[1.3]"
        dangerouslySetInnerHTML={{ __html: MACHINE_ART[type] }}
      />
    </span>
  );
}

export function Bar({ share, weave, className = "h-2.5" }: { share: number; weave?: Weave; className?: string }) {
  return (
    <span aria-hidden className={`block overflow-hidden rounded-full bg-line [--weave:12px] ${className}`}>
      <span className={`block h-full transition-[width] duration-500 ease-out ${weave ? `weave-${weave}` : "bg-navy"}`} style={{ width: `${Math.min(100, share * 100)}%` }} />
    </span>
  );
}

const yarns = [
  ["75D polyester, white", "Our own yarn", "243", "96.1", "2 days left", "amber"],
  ["50D polyester, navy", "Our own yarn", "699", "60.1", "11 days left", "pale"],
  ["Cotton 40s, white", "Our own yarn", "1,401", "108.1", "12 days left", "pale"],
  ["Cotton 40s, white", "Belongs to Sample Textiles", "518", "9.4", "55 days left", "pale"],
] as const;

export function Yarns() {
  return (
    <ul className="grid gap-3 @lg:grid-cols-2 md:gap-4">
      {yarns.map(([name, owner, kilos, use, left, tone]) => (
        <li key={name + owner} className={card}>
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pale text-navy">
              <Icon name="cone" className="size-6" />
            </span>
            <span className="leading-snug">
              <b className="block font-semibold">{name}</b>
              <span className="text-sm text-soft">{owner}</span>
            </span>
          </div>
          <div className="mt-4 flex items-end justify-between gap-3">
            <span className="text-3xl leading-none">
              {kilos} <small className="text-base text-soft">kg</small>
            </span>
            <Tag tone={tone}>{left}</Tag>
          </div>
          <p className="mt-2 text-sm text-soft max-md:hidden">about {use} kg used a day</p>
        </li>
      ))}
    </ul>
  );
}

const beams = {
  "Ready to load": [
    ["B-131", 900, "twill", "Dobby Twill", "Ready"],
    ["B-133", 2400, "crepe", "60g Georgette", "Ready"],
    ["B-134", 1100, "plain", "Cotton Voile", "Ready"],
  ],
  "On looms, ending first": [
    ["Loom 13", 150, "twill", "Dobby Twill", "about 2 shifts"],
    ["Loom 6", 150, "crepe", "60g Georgette", "about 2 shifts"],
    ["Loom 4", 410, "crepe", "60g Georgette", "about 4 shifts"],
  ],
} as const;

export function Beams() {
  return (
    <div className="grid gap-x-4 gap-y-6 @lg:grid-cols-2">
      {Object.entries(beams).map(([lane, rows], i) => (
        <section key={lane} className={i ? "" : "max-md:hidden"}>
          <h4 className="mb-3 font-semibold">{lane}</h4>
          <ul className="grid gap-3">
            {rows.map(([name, metres, weave, fabric, left]) => (
              <li key={name} className={`${card} py-4`}>
                <div className="flex justify-between">
                  <b className="font-semibold">{name}</b>
                  <span className="text-soft">{metres.toLocaleString("en-IN")} m</span>
                </div>
                <div aria-hidden className="my-2.5 flex h-8 items-center [--weave:12px]">
                  <span className="h-8 w-2 rounded-[3px] bg-navy" />
                  <span className={`grow weave-${weave}`} style={{ height: 5 + metres / 120 }} />
                  <span className="h-8 w-2 rounded-[3px] bg-navy" />
                </div>
                <div className="flex items-center justify-between text-soft">
                  {fabric}
                  <Tag tone={left === "about 2 shifts" ? "amber" : "pale"}>{left}</Tag>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const looms = [
  { no: 5, type: "water", kind: "Water jet", made: 92.4, target: 110, weave: "crepe", facts: ["Suresh", "60g Georgette", "14 shifts"] },
  { no: 6, type: "water", kind: "Water jet", made: 100.1, target: 110, weave: "crepe", facts: ["Suresh", "60g Georgette", "2 shifts"] },
  { no: 22, type: "power", kind: "Power loom", made: 28.5, target: 30, weave: "plain", facts: ["Rafiq", "Cotton Voile", "9 shifts"] },
] as const;

export function Looms() {
  return (
    <ul className="grid gap-3 @lg:grid-cols-2 md:gap-4">
      {looms.map(({ no, type, kind, made, target, weave, facts }, i) => (
        <li key={no} className={`${card} ${i == 1 ? "max-md:hidden" : ""}`}>
          <div className="flex items-start gap-3">
            <Art type={type} />
            <span className="mr-auto leading-snug">
              <b className="block text-lg font-semibold">Loom {no}</b>
              <span className="text-sm text-soft">{kind}</span>
            </span>
            <Tag tone="pale">Running</Tag>
          </div>
          <p className="mt-3 mb-2 flex items-end justify-between">
            <span className="text-3xl leading-none font-medium">
              {made} <small className="text-base font-normal text-soft">of {target} m</small>
            </span>
            <b className="font-semibold">{Math.round((made / target) * 100)}%</b>
          </p>
          <Bar share={made / target} weave={weave} />
          <dl className="mt-4 grid grid-cols-[auto_auto_auto] justify-between gap-3 border-t border-line pt-3 text-sm leading-snug">
            {["Weaver", "Fabric", "Beam ends in"].map((name, k) => (
              <div key={name}>
                <dt className="text-soft">{name}</dt>
                <dd className="font-semibold">{facts[k]}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
      <li className="flex flex-col rounded-3xl bg-ink p-5 text-off">
        <div className="flex items-start gap-3">
          <Art type="rapier" className="bg-off/10 [&_.f]:fill-sky/60" />
          <span className="mr-auto leading-snug">
            <b className="block text-lg font-semibold">Loom 12</b>
            <span className="text-sm text-[#a9bed2]">Rapier</span>
          </span>
          <span className="rounded-full bg-off px-3 py-0.5 text-sm font-semibold text-ink">Stopped</span>
        </div>
        <p className="mt-3 text-3xl leading-none font-medium">No beam</p>
        <p className="mt-2 text-[#a9bed2]">8 h, about 70 m not made</p>
        <p className="mt-auto border-t border-off/20 pt-3 text-sm max-md:mt-4">Beam B-131 is ready to load.</p>
      </li>
    </ul>
  );
}

const orders = [
  ["Order 2", "Example Sarees", "crepe", "60g Georgette", 323, 400, "Late by 2 days", "red", "24 December"],
  ["Order 3", "Demo Fabrics", "jacquard", "Jacquard Butta", 543, 4000, "Will be late", "amber", "3 January"],
  ["Order 1", "Sample Textiles", "satin", "Satin", 1047, 3000, "On time", "pale", "4 January"],
  ["Order 4", "Example Sarees", "plain", "Cotton Voile", 150, 150, "Ready to send", "sky", "31 December"],
] as const;

export function Orders() {
  return (
    <ul className="grid gap-3">
      {orders.map(([no, buyer, weave, fabric, made, wanted, state, tone, due], i) => (
        <li key={no} className={`${card} py-4 ${i == 3 ? "max-md:hidden" : ""}`}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span aria-hidden className={`size-6 rounded-lg [--weave:14px] weave-${weave}`} />
            <b className="font-semibold">{buyer}</b>
            <span className="mr-auto text-soft max-md:hidden">
              {no}, {fabric}
            </span>
            <span className="max-md:ml-auto">
              <Tag tone={tone}>{state}</Tag>
            </span>
          </div>
          <div className="mt-3 grid items-center gap-x-6 gap-y-1.5 @lg:grid-cols-[1fr_auto]">
            <Bar share={made / wanted} />
            <span className="flex justify-between gap-6 text-sm text-soft">
              <span>
                {made.toLocaleString("en-IN")} of {wanted.toLocaleString("en-IN")} m
              </span>
              <span>Due {due}</span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

const wages = [
  ["Bhavesh", 22, "3,826", "2,000", "7,182.88"],
  ["Dinesh", 22, "1,410", "", "8,460.00"],
  ["Imran", 22, "7,110", "1,500", "7,031.64"],
  ["Kailash", 22, "3,741", "", "8,977.92"],
  ["Mahesh", 22, "", "3,000", "11,300.00"],
] as const;

export function Wages() {
  return (
    <div className={`${card} md:p-7`}>
      <div className="flex items-baseline justify-between">
        <h4 className="text-lg font-semibold">Wages, 1 to 15 December</h4>
        <span className="text-soft max-md:hidden">By metre and by month</span>
      </div>
      <table className="mt-4 w-full text-right">
        <thead className="border-b-[1.5px] border-navy text-sm">
          <tr className="[&>*]:pb-2 [&>*]:font-semibold">
            <th className="text-left">Name</th>
            <th className="max-md:hidden">Shifts</th>
            <th>Metres</th>
            <th className="max-md:hidden">Advance</th>
            <th>To pay</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {wages.map(([name, shifts, metres, advance, pay]) => (
            <tr key={name} className="[&>*]:py-3">
              <th className="text-left font-semibold">{name}</th>
              <td className="max-md:hidden">{shifts}</td>
              <td>{metres}</td>
              <td className="max-md:hidden">{advance && `₹${advance}`}</td>
              <td className="font-semibold">₹{pay}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
