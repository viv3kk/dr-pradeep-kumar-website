"use client";

import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { DOCTOR } from "@/lib/doctor-data";
import { cn } from "@/lib/utils";

function FAQItem({
  q, a, isOpen, onToggle, index,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div className="reveal">
    <div
      className={cn(
        "border rounded-2xl overflow-hidden transition-all duration-200",
        isOpen
          ? "border-[#E8714A] bg-[#FFF4EE] shadow-[0_4px_16px_rgba(232,113,74,0.08)]"
          : "border-[#E7E5E4] bg-white hover:border-[#E8714A]/50"
      )}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span className="text-sm font-semibold text-[#1C1917] leading-snug">
          {q}
        </span>
        <ChevronDown
          size={18}
          className={cn(
            "text-coral-ink flex-shrink-0 transition-transform duration-300",
            isOpen ? "rotate-180" : ""
          )}
          aria-hidden="true"
        />
      </button>

      <div
        id={`faq-answer-${index}`}
        role="region"
        aria-labelledby={`faq-question-${index}`}
        inert={!isOpen}
        className={cn(
          "grid transition-[grid-template-rows] duration-300",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-[15px] text-[#57534E] leading-relaxed">
            {a}
          </p>
        </div>
      </div>
    </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="pt-16 md:pt-20 pb-16 md:pb-32 bg-[#FAF8F5]"
      aria-label="Frequently asked questions"
    >
      <div className="max-w-[760px] mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="reveal text-center mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest
                           text-coral-ink mb-4">
            FAQ
          </span>
          <h2
            className="font-serif text-[clamp(32px,5vw,52px)] font-bold text-[#1C1917] leading-tight"
            style={{ fontFamily: "var(--font-fraunces, 'Fraunces', serif)" }}
          >
            Questions you&apos;re<br/>
            probably thinking.
          </h2>
          <p className="mt-4 text-[17px] text-[#57534E] max-w-[380px] mx-auto leading-relaxed">
            Can&apos;t find what you&apos;re looking for? Call us directly — we&apos;re here to help.
          </p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {DOCTOR.faqs.map((faq, i) => (
            <FAQItem
              key={i}
              index={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        {/* CTA strip */}
        <div className="reveal mt-10 bg-white rounded-3xl border border-[#E7E5E4] p-6 text-center">
          <p className="text-sm font-semibold text-[#1C1917] mb-1">
            Still have questions?
          </p>
          <p className="text-sm text-muted mb-4">
            Our team is available Mon–Sat, 10 AM – 7 PM
          </p>
          <a
            href={`tel:${DOCTOR.clinic.phone}`}
            className="inline-flex items-center gap-2 bg-coral-strong text-white
                       font-semibold text-sm px-6 py-3 rounded-full
                       hover:bg-coral-deep transition-colors shadow-sm"
          >
            <Phone size={15} aria-hidden="true" /> {DOCTOR.clinic.phone}
          </a>
        </div>

      </div>
    </section>
  );
}
