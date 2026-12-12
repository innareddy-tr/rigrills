import Image from "next/image";
import React from "react";
import Reveal from "@/components/Reveal";

const items = [
  { id: 1, name: "Aarav N.", quote: "Flawless installation. The balcony feels open and safe for our kids.", role: "Homeowner, Bengaluru" },
  { id: 2, name: "Priya S.", quote: "Minimal look, zero rust so far. Worth the investment.", role: "Apartment owner, Mumbai" },
  { id: 3, name: "Rahul K.", quote: "Quick turnaround and great service. Highly recommend.", role: "Builder partner, Hyderabad" },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-4xl text-ink sm:text-5xl">What clients say</h2>
        <div className="mt-12 grid items-start gap-4 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={t.id} delay={i * 100} className={i === 1 ? "" : "md:mt-10"}>
              <figure className="rounded-3xl bg-panel p-6">
                <span aria-hidden="true" className="block h-8 text-6xl leading-none text-violet-600">“</span>
                <blockquote className="mt-3 text-base leading-relaxed text-ink">{t.quote}</blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <Image src={`/images/testimonials/${t.id}.png`} alt="" width={80} height={80} className="h-11 w-11 rounded-full object-cover" />
                  <span>
                    <span className="block text-sm text-ink">{t.name}</span>
                    <span className="block text-xs text-ink/50">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
