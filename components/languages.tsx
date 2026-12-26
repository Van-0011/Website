"use client";

import { useState } from "react";
import { Picture, type Shot } from "./ui";

const languages: { code: string; name: string; window: Shot; phone: Shot }[] = [
  { code: "en", name: "English", window: "today", phone: "phone-en" },
  { code: "gu", name: "ગુજરાતી", window: "today-gu", phone: "phone-gu" },
  { code: "hi", name: "हिन्दी", window: "today-hi", phone: "phone-hi" },
];

/** The first page of VAN. The buttons change its language, as in the program. */
export function Languages() {
  const [code, setCode] = useState("en");
  const { name, window, phone } = languages.find((l) => l.code === code)!;
  const alt = `The Today page of VAN in ${name}: metres woven, target, machines running and what needs you now`;
  return (
    <div className="linen overflow-hidden rounded-[1.75rem] p-4 md:rounded-[2.5rem] md:p-8 lg:px-20 lg:pb-14">
      <div role="group" aria-label="Language of the program" className="mx-auto mb-4 flex w-fit gap-1 rounded-full bg-off p-1 md:mb-8">
        {languages.map((l) => (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={l.code === code}
            onClick={() => setCode(l.code)}
            className="cursor-pointer rounded-full px-4 py-2 transition-colors hover:bg-pale aria-pressed:bg-navy aria-pressed:text-off md:px-6"
          >
            {l.name}
          </button>
        ))}
      </div>
      <div className="md:hidden">
        <Picture first shot={phone} alt={alt} sizes="90vw" />
      </div>
      <div className="overflow-hidden rounded-2xl shadow-[0_2px_6px_#282b3014,0_24px_60px_#282b3026] max-md:hidden">
        <Picture first shot={window} alt={alt} sizes="(min-width: 84rem) 1104px, 88vw" />
      </div>
    </div>
  );
}
