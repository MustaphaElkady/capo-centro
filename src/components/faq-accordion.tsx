import { ChevronDown } from 'lucide-react';

export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl border-t border-line">
      {items.map((item, index) => (
        <details key={item.question} className="group border-b border-line" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-start font-serif text-lead font-medium text-brand-900 [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-sand-100 text-brand-700">
              <ChevronDown className="h-4 w-4 transition group-open:rotate-180" aria-hidden />
            </span>
          </summary>
          <p className="pb-6 text-body text-stone">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
