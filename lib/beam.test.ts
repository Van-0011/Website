import assert from "node:assert/strict";
import test from "node:test";
import { beamLife } from "./beam.ts";

const loom = { rpm: 600, pick: 60, hours: 24, efficiency: 85, beam: 2000 };

test("metres a day and days left", () => {
  const life = beamLife(loom);
  assert.equal(life?.metresPerDay.toFixed(1), "310.9");
  assert.equal(life?.days.toFixed(1), "6.4");
});

test("no answer while a box is empty, zero or negative", () => {
  for (const key of Object.keys(loom)) {
    for (const value of [0, -1, NaN]) assert.equal(beamLife({ ...loom, [key]: value }), null, `${key} ${value}`);
  }
});
