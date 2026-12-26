"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { base } from "@/lib/site";
import { TrialButton } from "./trial";
import { wrap } from "./ui";

export function Header({ links }: { links: string[][] }) {
  const path = usePathname().replace(/(.)\/$/, "$1");
  const items = (className: string) =>
    links.map(([href, label]) => (
      <Link
        key={href}
        href={href}
        aria-current={path === href ? "page" : undefined}
        onClick={() => document.getElementById("menu")?.hidePopover()}
        className={`transition-colors hover:text-navy aria-[current=page]:text-navy ${className}`}
      >
        {label}
      </Link>
    ));

  return (
    <header className="sticky top-0 z-30 bg-off">
      <div className={`${wrap} flex h-18 items-center gap-3 md:h-20`}>
        <Link href="/" className="mr-auto lg:mr-10">
          <img src={`${base}/van-logo.svg`} alt="VAN" width={104} height={34} className="h-[30px] w-auto md:h-[34px]" />
        </Link>
        <nav aria-label="Main" className="mr-auto hidden gap-8 font-medium lg:flex">
          {items("")}
        </nav>
        <TrialButton className="bg-navy px-4 py-2.5 text-off hover:bg-deep max-[23rem]:text-sm max-sm:hidden md:px-5" />
        <button type="button" popoverTarget="menu" aria-label="Menu" className="-mr-2 grid size-11 cursor-pointer place-items-center lg:hidden">
          <span aria-hidden className="h-2.5 w-6 border-y-2 border-ink" />
        </button>
      </div>
      <nav id="menu" popover="auto" aria-label="Menu" className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-off px-5 pt-24 text-ink lg:hidden">
        <button type="button" popoverTarget="menu" popoverTargetAction="hide" className="absolute top-4 right-5 cursor-pointer py-2 text-soft">
          Close
        </button>
        <div className="flex flex-col">{items("title border-b border-line py-5 text-3xl")}</div>
      </nav>
    </header>
  );
}
