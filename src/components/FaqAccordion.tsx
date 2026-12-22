import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#DDE7F2] border-y border-[#DDE7F2]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#0284C7] cursor-pointer"
            >
              <span className="flex-1 min-w-0 font-display text-base font-semibold text-[#0B1F3A] break-words">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#4A5D7A] transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#0284C7]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-2 sm:pr-8 text-[15px] leading-relaxed text-[#4A5D7A] break-words">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
