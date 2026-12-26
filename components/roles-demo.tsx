"use client";

import { useState } from "react";
import { card, chip, Icon } from "./pieces";

const factory = [["home", "Today"], ["pen", "Daily entry"], ["grid", "Machines"], ["cone", "Yarn"], ["roll", "Beams"], ["cloth", "Fabric"], ["people", "People"]];
const money = [["truck", "Orders"], ["bill", "Bills"], ["book", "Accounts"], ["coin", "Wages"]];

/** The menu of the program for two people. */
export function RolesDemo() {
  const [owner, setOwner] = useState(true);
  const list = (rows: string[][]) => (
    <ul className="mt-2 grid gap-0.5">
      {rows.map(([icon, name]) => (
        <li key={name} className="flex items-center gap-3 py-1.5 whitespace-nowrap md:px-4">
          <Icon name={icon} />
          {name}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="mx-auto grid max-w-2xl gap-4">
      <div role="group" aria-label="Who signs in" className="mx-auto flex rounded-full bg-off p-1">
        {["Owner", "Supervisor"].map((name, i) => (
          <button key={name} type="button" aria-pressed={owner === !i} onClick={() => setOwner(!i)} className={`${chip} px-6 hover:bg-pale aria-pressed:bg-navy aria-pressed:text-off`}>
            {name}
          </button>
        ))}
      </div>
      <div className={`${card} grid grid-cols-2 gap-4 md:p-7`} aria-live="polite">
        <div>
          <h4 className="text-soft md:px-4">Factory</h4>
          {list(factory)}
        </div>
        <div>
          <h4 className="text-soft md:px-4">Money</h4>
          {owner ? list(money) : <p className="mt-3 rounded-3xl bg-[#ebeff1] p-4 text-soft">A supervisor does not see this part. No rates, no wages, no accounts.</p>}
        </div>
      </div>
    </div>
  );
}
