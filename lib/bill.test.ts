import assert from "node:assert/strict";
import test from "node:test";
import { makeBill } from "./bill.ts";

const taka = [
  { no: 1, metres: 218.5, fabric: "60g Georgette", rate: 21.5 },
  { no: 2, metres: 104.5, fabric: "60g Georgette", rate: 21.5 },
  { no: 3, metres: 329.5, fabric: "Dobby Twill", rate: 42 },
];

// Bill 2026-27/406 of the sample factory in the program.
test("the same amounts as the program", () => {
  const bill = makeBill(taka, false);
  assert.deepEqual(bill.lines.map((l) => [l.count, l.metres, l.amount]), [[2, 323, 694450], [1, 329.5, 1383900]]);
  assert.equal(bill.taxable, 2078350);
  assert.deepEqual(bill.taxes, [["IGST", 103918]]);
  assert.equal(bill.roundOff, 32);
  assert.equal(bill.total, 2182300);
});

test("two equal taxes within the state, and nothing for no taka", () => {
  const { taxes, taxable, roundOff, total } = makeBill(taka, true);
  assert.deepEqual(taxes, [["CGST", 51959], ["SGST", 51959]]);
  assert.equal(taxable + 2 * 51959 + roundOff, total);
  assert.equal(makeBill([], true).total, 0);
});
