"use client";

import { useState } from "react";
import { makeBill, type Taka } from "@/lib/bill";
import { card, chip, type Weave } from "./pieces";

const stock: { fabric: string; weave: Weave; rate: number; taka: [number, number][] }[] = [
  { fabric: "60g Georgette", weave: "crepe", rate: 21.5, taka: [[4281, 101.5], [4286, 117], [4291, 110.5], [4296, 103]] },
  { fabric: "Satin", weave: "satin", rate: 19.8, taka: [[4287, 111.5], [4292, 104], [4297, 97.5], [4277, 102.5]] },
  { fabric: "Dobby Twill", weave: "twill", rate: 42, taka: [[4293, 98.5], [4278, 96], [4283, 112.5], [4288, 105]] },
];
const all: Taka[] = stock.flatMap(({ fabric, rate, taka }) => taka.map(([no, metres]) => ({ no, metres, fabric, rate })));
const rupees = (paise: number) => (paise / 100).toLocaleString("en-IN", { style: "currency", currency: "INR" }).replace("-", "−");

/** Taka in stock, and the bill of those that are picked. */
export function BillDemo() {
  const [picked, setPicked] = useState([4281, 4286, 4293]);
  const [home, setHome] = useState(false);
  const chosen = all.filter((t) => picked.includes(t.no));
  const bill = makeBill(chosen, home);
  const row = "flex justify-between gap-6 py-1";

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 @4xl:grid-cols-[1fr_1.1fr]">
      <div className="grid gap-3">
        {stock.map(({ fabric, weave, taka }) => (
          <section key={fabric} aria-label={fabric} className={`${card} p-4 md:p-5`}>
            <h4 className="flex items-center gap-2.5 font-semibold">
              <span aria-hidden className={`size-6 rounded-lg [--weave:14px] weave-${weave}`} />
              {fabric}
            </h4>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {taka.map(([no, metres]) => (
                <button
                  key={no}
                  type="button"
                  aria-pressed={picked.includes(no)}
                  aria-label={`Taka ${no}, ${metres} metres`}
                  onClick={() => setPicked(picked.includes(no) ? picked.filter((n) => n !== no) : [...picked, no])}
                  className="cursor-pointer rounded-2xl bg-[#ebeff1] px-2 py-2.5 text-left leading-snug transition-colors hover:bg-pale active:scale-[.98] aria-pressed:bg-navy aria-pressed:text-off md:px-3"
                >
                  <span className="block text-sm opacity-80">{no}</span>
                  <b className="font-semibold whitespace-nowrap">{metres} m</b>
                </button>
              ))}
            </div>
          </section>
        ))}
        <div role="group" aria-label="Where the buyer is" className="flex rounded-full bg-off p-1">
          {["Buyer in Rajasthan", "Buyer in Gujarat"].map((name, i) => (
            <button key={name} type="button" aria-pressed={home === !!i} onClick={() => setHome(!!i)} className={`${chip} flex-1 hover:bg-pale aria-pressed:bg-navy aria-pressed:text-off max-md:px-2`}>
              {name}
            </button>
          ))}
        </div>
      </div>

      <section aria-label="The bill" className="flex min-h-[27rem] @4xl:min-h-[34rem] flex-col bg-white p-5 text-[.95rem] leading-snug shadow-[0_2px_4px_#282b301a,0_18px_40px_#282b3024] tabular-nums md:p-8">
        <div className="flex justify-between gap-6 border-b-[1.5px] border-navy pb-4">
          <div>
            <b className="text-lg font-semibold">Sample Weaving Works</b>
            <p className="text-sm text-soft">Surat, Gujarat</p>
          </div>
          <div className="text-right">
            <b className="text-lg font-semibold">Tax invoice</b>
            <p className="text-sm text-soft">2026-27/408</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-soft">Bill to</p>
        <p className="font-semibold">Example Sarees, {home ? "Ahmedabad" : "Jaipur"}</p>

        {chosen.length ? (
          <>
            <table className="mt-5 w-full text-right">
              <thead className="border-b border-ink text-sm">
                <tr className="[&>*]:pb-1.5 [&>*]:font-semibold">
                  <th className="text-left">Fabric</th>
                  <th>Taka</th>
                  <th>Metres</th>
                  <th className="max-md:hidden">Rate</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {bill.lines.map(({ fabric, count, metres, rate, amount }) => (
                  <tr key={fabric} className="[&>*]:py-2">
                    <td className="text-left">{fabric}</td>
                    <td>{count}</td>
                    <td>{metres}</td>
                    <td className="max-md:hidden">{rupees(rate * 100)}</td>
                    <td>{rupees(amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-auto ml-auto w-full max-w-72 pt-6">
              <p className={row}>
                Taxable value <span>{rupees(bill.taxable)}</span>
              </p>
              {bill.taxes.map(([name, amount]) => (
                <p key={name} className={row}>
                  <span>
                    {name} {home ? "2.5" : "5"}%
                  </span>
                  <span>{rupees(amount)}</span>
                </p>
              ))}
              <p className={row}>
                Round off <span>{rupees(bill.roundOff)}</span>
              </p>
              <p className="mt-2 flex justify-between border-t-[1.5px] border-navy pt-3 text-xl font-semibold" aria-live="polite">
                Total <span>{rupees(bill.total)}</span>
              </p>
            </div>
          </>
        ) : (
          <p className="m-auto max-w-[22ch] text-center text-lg text-soft">Pick a taka from the stock and the bill begins here.</p>
        )}
      </section>
    </div>
  );
}
