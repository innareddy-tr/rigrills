"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import CountUp from "react-countup";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import Reveal from "@/components/Reveal";

const keepOut = [
  ["Pigeons", -12], ["Sparrows", 6], ["Monkeys", -4], ["Droppings", 10], ["Nesting", -8],
  ["Child falls", 3], ["Pet falls", -14], ["Cricket balls", 8], ["Litter", -3], ["Feathers", 12],
];
const places = ["Balconies", "Windows", "Duct areas", "Staircases", "Terraces", "Sports courts"];
const steps = [
  ["Contact & inspection", "We visit and inspect your site."],
  ["Free quotation", "A clear estimate from real measurements."],
  ["Custom fabrication", "Cables, nets or frames cut to your space."],
  ["Installation", "Neat, safe fitting by our team."],
  ["Payment & warranty", "Invoice and warranty card handed over."],
];

const tabs = [
  { title: "What we keep out", bar: "bg-peri", image: "/images/ourspecialization/bird_safety_net.png", alt: "Bird safety net across a high-rise balcony" },
  { title: "Where we install", bar: "bg-bubblegum", image: "/balcony.png", alt: "Terrace fitted with invisible grills" },
  { title: "How it works", bar: "bg-sun", image: "/images/site/about-installers.png", alt: "Installers measuring and fitting grill cables" },
];

const options = [
  {
    name: "Invisible grills",
    image: "/images/ourspecialization/invinsible_grills.png",
    text: "Slim stainless-steel cables that guard the drop while the view stays open.",
    points: ["High-tensile steel cables", "Rust resistant", "Child and pet safe"],
  },
  {
    name: "Bird nets",
    image: "/images/ourspecialization/bird_safety_net.png",
    text: "Fine netting that stops pigeons nesting on balconies, ducts and ledges.",
    points: ["UV-protected material", "Weather resistant", "Lets light and air through"],
  },
  {
    name: "Safety nets",
    image: "/images/ourspecialization/balcony_safety_nets.png",
    text: "Strong nets for balconies, staircases and open areas where falls are a risk.",
    points: ["Securely anchored", "Cut to your space", "Low maintenance"],
  },
  {
    name: "Cloth hangers",
    image: "/images/ourspecialization/cloth_hangers.png",
    text: "Ceiling-mounted rails that dry laundry overhead and free up floor space.",
    points: ["Pulley operated", "Fits most balconies", "Fitted after a site check"],
  },
];

const Panel = ({ tab }) => {
  if (tab === 0) {
    return (
      <div className="flex h-full flex-wrap content-end justify-center gap-x-1 gap-y-2 pb-3">
        {keepOut.map(([label, turn], i) => (
          <span
            key={label}
            style={{ rotate: `${turn}deg`, animation: `pill-drop 0.7s ${i * 70}ms both ease-in` }}
            className="rounded-full border border-ink/60 bg-white px-4 py-1.5 text-sm text-ink"
          >
            #{label.replace(" ", "")}
          </span>
        ))}
      </div>
    );
  }
  if (tab === 1) {
    return (
      <ul className="flex h-full flex-col justify-center gap-2">
        {places.map((place, i) => (
          <li
            key={place}
            style={{ width: `${96 - i * 9}%`, animation: `tab-fill 0.6s ${i * 80}ms both ease-out` }}
            className="overflow-hidden whitespace-nowrap rounded-lg bg-bubblegum px-4 py-1.5 text-sm text-white"
          >
            {place}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ol className="flex h-full flex-col justify-center gap-1.5">
      {steps.map(([name, text], i) => (
        <li key={name} className="flex items-start gap-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sun text-xs text-ink">{i + 1}</span>
          <span className="text-xs leading-snug">
            <span className="block text-ink">{name}</span>
            <span className="text-ink/55">{text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
};

const Highlights = () => {
  const [tab, setTab] = useState(0);
  const [option, setOption] = useState(0);
  const current = options[option];

  return (
    <section className="bg-paper py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-center text-4xl leading-[1.05] text-ink sm:text-5xl">
            Protection planned around your home
          </h2>
        </Reveal>

        <div className="mt-7 grid gap-4 lg:grid-cols-[2fr_3fr]">
          <Reveal className="h-full">
            <div className="group flex h-full flex-col rounded-3xl bg-panel p-5 sm:p-6">
              <h3 className="text-2xl text-ink">{tabs[tab].title}</h3>
              <div className="relative mt-3 h-36 overflow-hidden rounded-2xl sm:h-40">
                <Image key={tabs[tab].image} src={tabs[tab].image} alt={tabs[tab].alt} fill sizes="(min-width: 1024px) 36vw, 90vw" className="object-cover" />
              </div>
              <div key={tab} className="mt-3 h-64 overflow-hidden rounded-2xl bg-white px-3">
                <Panel tab={tab} />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {tabs.map((t, i) => (
                  <button key={t.title} type="button" onClick={() => setTab(i)} aria-label={t.title} className="py-2">
                    <span className="block h-1.5 overflow-hidden rounded-full bg-ink/10">
                      {i === tab ? (
                        <span
                          className={`block h-full ${t.bar} group-hover:[animation-play-state:paused]`}
                          style={{ animation: "tab-fill 6s linear forwards" }}
                          onAnimationEnd={() => setTab((i + 1) % tabs.length)}
                        />
                      ) : (
                        <span className={`block h-full ${t.bar} ${i < tab ? "" : "opacity-20"}`} />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="h-full" delay={120}>
            <div className="flex h-full flex-col rounded-3xl bg-panel p-5 sm:p-6">
              <h3 className="text-2xl text-ink">Pick your protection</h3>
              <div className="mt-4 grid flex-1 gap-4 sm:grid-cols-[11rem_1fr]">
                <div className="grid grid-cols-2 content-start gap-3 sm:grid-cols-1">
                  <div className="flex min-h-40 flex-col justify-between rounded-2xl bg-sun p-4 text-ink">
                    <span className="text-xs">Projects completed</span>
                    <span className="mt-6 text-4xl"><CountUp end={500} suffix="+" enableScrollSpy scrollSpyOnce /></span>
                  </div>
                  <div className="flex min-h-40 flex-col justify-between rounded-2xl bg-bubblegum p-4 text-white">
                    <span className="text-xs">Happy customers</span>
                    <span className="mt-6 text-4xl"><CountUp end={470} suffix="+" enableScrollSpy scrollSpyOnce /></span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <div className="flex flex-wrap gap-1 self-start rounded-2xl border border-ink/20 p-1">
                    {options.map((o, i) => (
                      <button
                        key={o.name}
                        type="button"
                        onClick={() => setOption(i)}
                        aria-pressed={i === option}
                        className={`rounded-xl px-3 py-1.5 text-xs transition-colors ${i === option ? "bg-ink text-white" : "text-ink hover:bg-ink/5"}`}
                      >
                        {o.name}
                      </button>
                    ))}
                  </div>
                  <div key={option} className="mt-3 flex flex-1 flex-col rounded-2xl bg-white p-4">
                    <div className="relative mb-3 h-36 overflow-hidden rounded-xl sm:h-40">
                      <Image src={current.image} alt={`${current.name} installed`} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
                    </div>
                    <p className="text-lg leading-snug text-ink">{current.text}</p>
                    <ul className="mt-3 space-y-2">
                      {current.points.map((point, i) => (
                        <li
                          key={point}
                          style={{ animation: `pill-drop 0.5s ${i * 90}ms both ease-out` }}
                          className="flex items-center gap-3 text-sm text-ink/75"
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white"><FiCheck /></span>
                          {point}
                        </li>
                      ))}
                    </ul>
                    <Link href="/services" className="mt-auto flex items-center gap-2 self-start pt-3 text-sm text-violet-700">
                      Explore services <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
