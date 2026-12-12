import React from "react";
import { FiCheck, FiX } from "react-icons/fi";
import Reveal from "@/components/Reveal";

const others = [
  "Generic designs that block the view",
  "Limited material and spacing options",
  "Inconsistent finishing and alignment",
  "Higher maintenance over time",
  "One standard solution for every home",
];

const ours = [
  "Clean, minimal designs that keep the view",
  "Engineered materials with precise spacing",
  "Professional installation and finish",
  "Low maintenance, long-term reliability",
  "Grills, windows, nets, hangers and sports nets",
];

const benefits = [
  ["High-quality materials", "UV-protected, weather-resistant materials made to last."],
  ["Skilled installers", "An experienced team that cares about precision on every job."],
  ["Made to your site", "Measured and planned around your space and needs."],
  ["Low maintenance", "Durable products that need very little upkeep."],
  ["Transparent pricing", "Clear written quotations with no hidden costs."],
  ["Support after fitting", "Prompt service and dependable after-installation help."],
];

const WhyChooseUs = () => {
  return (
    <section id="why" className="bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-center text-4xl leading-[1.05] text-ink sm:text-5xl">
            Why people
            <br />
            choose us
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-3xl bg-panel p-7">
              <h3 className="text-2xl text-ink/60">Typical installers</h3>
              <ul className="mt-6 space-y-4">
                {others.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-ink/60">
                    <FiX className="mt-0.5 h-5 w-5 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className="h-full" delay={120}>
            <div className="h-full rounded-3xl bg-violet-600 p-7 text-white">
              <h3 className="text-2xl">Reddy Anti Bird Solutions</h3>
              <ul className="mt-6 space-y-4">
                {ours.map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sun text-ink">
                      <FiCheck className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(([title, text], i) => (
            <Reveal key={title} delay={(i % 3) * 90} className="h-full">
              <div className="h-full rounded-3xl bg-panel p-6">
                <h3 className="text-xl text-ink">{title}</h3>
                <p className="mt-2 text-sm text-ink/60">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
