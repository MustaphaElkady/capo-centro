import { ChevronDown } from 'lucide-react';

export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {items.map((item, index) => (
        <details key={item.question} className="group px-6 py-5" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-start font-semibold text-brand-900 [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown className="h-5 w-5 shrink-0 text-brand-500 transition group-open:rotate-180" aria-hidden />
          </summary>
          <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
