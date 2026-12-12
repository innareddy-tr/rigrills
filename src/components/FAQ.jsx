"use client";
import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    question: "Are anti-bird nets safe and durable?",
    answer: "Yes. Our anti-bird nets are made from UV-protected, weather-resistant materials designed for long-term use.",
  },
  {
    question: "Are invisible grills safe for children and pets?",
    answer: "Yes. Invisible grills use high-tensile stainless-steel cables that are securely installed to prevent falls.",
  },
  {
    question: "Do balcony safety nets block airflow or sunlight?",
    answer: "No. Safety nets are designed to let air and natural light through while keeping the space safe.",
  },
  {
    question: "Can ceiling cloth hangers be installed in all apartments?",
    answer: "They can be fitted in most balconies after a site inspection to check the ceiling is suitable.",
  },
  {
    question: "How does an installation work?",
    answer: "We inspect your site, share a written quotation, prepare the cables, nets or frames to your measurements, then install them.",
  },
  {
    question: "Do you provide a warranty?",
    answer: "You receive an invoice and a warranty card after installation. You can look it up any time on the Check warranty page.",
  },
  {
    question: "Which cities do you serve?",
    answer: "Bengaluru, Hyderabad, Mumbai, Pune and Chennai.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-4xl leading-[1.05] text-ink sm:text-5xl">
          Frequently asked
          <br />
          questions
        </h2>
        <div className="mt-10 divide-y divide-ink/10">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-base text-ink"
                >
                  {faq.question}
                  <FiChevronDown className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? "rotate-180 text-violet-600" : ""}`} />
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}>
                  <p className="overflow-hidden text-sm leading-relaxed text-ink/60">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
