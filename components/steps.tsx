import { steps } from "@/lib/content";

export function Steps() {
  return (
    <ol className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
      {steps.map(([name, text], i) => (
        <li key={name} className="border-t-2 border-navy pt-5">
          <span className="font-semibold text-navy">{i + 1}</span>
          <h3 className="mt-2 text-xl leading-snug font-semibold">{name}</h3>
          <p className="mt-2 text-soft">{text}</p>
        </li>
      ))}
    </ol>
  );
}
