import shots from "@/lib/shots.json";
import { MACHINE_ART } from "@/lib/machine-art";

export type Shot = keyof typeof shots;

export const wrap = "mx-auto w-full max-w-[84rem] px-5 md:px-10";
export const h1 = "title text-[clamp(2.9rem,6.6vw,5.9rem)]";
export const h2 = "title text-[clamp(2.2rem,4.4vw,3.9rem)]";
export const h3 = "title text-[clamp(1.6rem,2.3vw,2.1rem)]";

/** A picture of the program. `sizes`: how wide it is shown. */
export function Picture({ shot, alt, sizes, className = "", first }: { shot: Shot; alt: string; sizes: string; className?: string; first?: boolean }) {
  const [width, height] = shots[shot];
  return (
    <img
      src={`/app/${shot}.webp`}
      srcSet={`/app/${shot}-900.webp ${Math.min(900, width)}w, /app/${shot}.webp ${width}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      className={`h-auto w-full ${className}`}
    />
  );
}

/** On a phone a picture is shown larger than the screen, to be read by swiping. */
export const swipe = "max-md:overflow-x-auto max-md:overflow-y-hidden max-md:[scrollbar-width:none]";
export const large = "max-md:w-[165%] max-md:max-w-none";

/** The machine types as they are drawn in the program. */
export function Machine({ type }: { type: keyof typeof MACHINE_ART }) {
  return (
    <svg
      viewBox="0 0 64 48"
      aria-hidden
      className="w-20 fill-none stroke-ink stroke-2 [stroke-linecap:round] [stroke-linejoin:round] [&_.f]:fill-sky [&_.f]:stroke-none [&_.thin]:stroke-[1.3]"
      dangerouslySetInnerHTML={{ __html: MACHINE_ART[type] }}
    />
  );
}

/** A length of cloth in the fabrics of the program. */
export function Cloth({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex ${className}`}>
      <span className="weave-crepe flex-[5]" />
      <span className="weave-satin flex-[3]" />
      <span className="weave-twill flex-[4]" />
      <span className="weave-jacquard flex-[1.5]" />
      <span className="weave-plain flex-[2.5]" />
    </div>
  );
}
