import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Anek_Gujarati, Anek_Latin } from "next/font/google";
import Link from "next/link";
import { Header } from "@/components/header";
import { Trial } from "@/components/trial";
import { wrap } from "@/components/ui";
import { areas } from "@/lib/content";
import { base, siteUrl, trialLink } from "@/lib/site";
import "./globals.css";

// The letters of the program itself.
const latin = Anek_Latin({ subsets: ["latin"], variable: "--font-latin" });
const gujarati = Anek_Gujarati({ subsets: ["gujarati"], variable: "--font-gujarati", preload: false });
const devanagari = Anek_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", preload: false });

const title = "VAN: ERP software for weaving factories";
const description =
  "VAN is an ERP that follows your weaving factory from yarn to payment: looms, beams, taka, wages, GST bills and accounts. In English, Gujarati and Hindi. Free for 30 days.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | VAN" },
  description,
  ...(siteUrl && {
    metadataBase: new URL(siteUrl),
    alternates: { canonical: "./" },
    openGraph: { type: "website", images: [{ url: "/share.jpg", width: 1200, height: 630 }] },
  }),
};

export const viewport: Viewport = { themeColor: "#f9f7f2" };

const product = areas.map((a) => [`/${a.slug}`, a.title]);
const more = [["/price", "Price"], ["/questions", "Questions"]];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const column = (name: string, links: string[][]) => (
    <nav aria-label={name}>
      <p className="font-semibold">{name}</p>
      <ul className="mt-3 space-y-2 text-soft">
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="transition-colors hover:text-navy">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
  return (
    <html lang="en-IN" className={`${latin.variable} ${gujarati.variable} ${devanagari.variable}`}>
      <body className="bg-off font-sans text-[1.0625rem] leading-relaxed text-ink">
        <Header links={[...product, ...more]} />
        <main>
          {children}
          <Trial />
        </main>
        <footer className={`${wrap} grid grid-cols-2 gap-x-8 gap-y-12 py-16 md:grid-cols-[2fr_1fr_1fr_1fr]`}>
          <div className="max-md:col-span-2">
            <img src={`${base}/van-logo.svg`} alt="VAN" width={104} height={34} />
            <p className="mt-4 max-w-[30ch] text-soft">Software for weaving factories, from yarn to payment.</p>
          </div>
          {column("The program", product)}
          {column("Good to know", more)}
          <div>
            <p className="font-semibold">Talk to us</p>
            <a href={trialLink} target="_blank" rel="noopener" className="mt-3 inline-block text-soft transition-colors hover:text-navy">
              WhatsApp
            </a>
          </div>
          <p className="col-span-full border-t border-line pt-6 text-soft">© VAN. All rights reserved. The factory in the pictures is invented.</p>
        </footer>
      </body>
    </html>
  );
}
