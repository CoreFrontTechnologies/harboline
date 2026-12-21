"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface AccordionItem {
  id?: string;
  question: string;
  answer: string;
}

export function FAQAccordion({
  items,
  includeSchema = false,
}: {
  items: AccordionItem[];
  includeSchema?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const jsonLd = includeSchema
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <div className="divide-y divide-stone rounded-2xl border border-stone bg-surface">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${item.id || index}`;
          const buttonId = `faq-button-${item.id || index}`;

          return (
            <div key={item.id || item.question} className="px-6 py-5 sm:px-8">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-start justify-between gap-4 text-left"
              >
                <span className="font-editorial text-lg font-medium text-ink sm:text-xl">
                  {item.question}
                </span>
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-stone bg-cream text-ink transition-colors">
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="mt-3 pr-8 text-sm leading-relaxed text-ink-secondary sm:text-base"
              >
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
