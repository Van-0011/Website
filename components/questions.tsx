export function Questions({ items }: { items: string[][] }) {
  return (
    <div className="border-t border-line">
      {items.map(([question, answer]) => (
        <details key={question} className="group border-b border-line">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-xl font-semibold hover:text-navy md:text-2xl">
            {question}
            <span aria-hidden className="relative size-5 shrink-0 before:absolute before:inset-x-0 before:top-[9px] before:h-0.5 before:bg-navy after:absolute after:inset-y-0 after:left-[9px] after:w-0.5 after:bg-navy group-open:after:hidden" />
          </summary>
          <p className="max-w-[62ch] pb-7 text-pretty text-lg text-soft">{answer}</p>
        </details>
      ))}
    </div>
  );
}
