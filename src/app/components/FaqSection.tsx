"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What services do you offer?",
    answer:
      "We offer full-stack web development services, covering modern responsive UI design, backend systems, API integrations, and production deployment.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "Depending on the project scope and features, it can take anywhere from a few days to several weeks. We always agree on clear milestones and timelines from day one.",
  },
  {
    question: "Do you provide website maintenance?",
    answer:
      "Yes, we provide ongoing maintenance and support to keep your website updated, secure, fast, and running smoothly.",
  },
  {
    question: "Do you offer SEO services?",
    answer:
      "Yes, we integrate technical SEO best practices—fast loading, clean metadata, semantic structure, and mobile responsiveness—into every website we build.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="relative overflow-hidden bg-[#F9F9F8] py-16 text-neutral-900 md:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="text-center">
          <div
            className="mx-auto h-[2px] w-7 rounded-full bg-[#FF6B00]"
            aria-hidden="true"
          />
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#1E2530] sm:text-3xl lg:text-[36px]">
            Frequently <span className="text-[#FF6B00]">Asked Questions</span>
          </h2>
          <p className="mt-2 text-xs font-medium text-neutral-500 sm:text-sm">
            Clear answers to common questions about our workflow, timelines, and
            support.
          </p>
        </div>

        {/* Accordion List */}
        <div className="mt-10 space-y-3.5 md:mt-12">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`rounded-xl border bg-white transition-all duration-200 ${
                  isOpen
                    ? "border-[#FF6B00]/45 shadow-[0_6px_24px_rgba(255,107,0,0.06)]"
                    : "border-neutral-200/80 hover:border-orange-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span
                    className={`text-sm font-semibold transition-colors sm:text-base lg:text-[17px] ${
                      isOpen ? "text-[#FF6B00]" : "text-[#1E2530]"
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-[#FF6B00] text-white"
                        : "bg-[#FFF3EB] text-[#FF6B00]"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={2.2} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={2.2} />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-neutral-100 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-neutral-600 sm:px-6 sm:text-[15px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

