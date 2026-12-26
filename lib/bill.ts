export type Taka = { no: number; metres: number; fabric: string; rate: number };

const GST = 5;

/** A bill as VAN makes it. Money is counted in whole paise. */
export function makeBill(taka: Taka[], sameState: boolean) {
  const lines = [...new Set(taka.map((t) => t.fabric))].map((fabric) => {
    const rows = taka.filter((t) => t.fabric === fabric);
    const metres = Math.round(rows.reduce((sum, t) => sum + t.metres, 0) * 100) / 100;
    return { fabric, count: rows.length, metres, rate: rows[0].rate, amount: Math.round(metres * rows[0].rate * 100) };
  });
  const taxable = lines.reduce((sum, l) => sum + l.amount, 0);
  const half = Math.round((taxable * GST) / 200);
  const taxes: [string, number][] = sameState ? [["CGST", half], ["SGST", half]] : [["IGST", Math.round((taxable * GST) / 100)]];
  const exact = taxes.reduce((sum, [, amount]) => sum + amount, taxable);
  const total = Math.round(exact / 100) * 100;
  return { lines, taxable, taxes, roundOff: total - exact, total };
}
