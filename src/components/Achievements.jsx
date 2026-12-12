"use client";
import React from "react";
import Image from "next/image";
import CountUp from "react-countup";
import Reveal from "@/components/Reveal";

const rows = [
  {
    art: "/images/art/tower.webp",
    value: 500,
    suffix: "+",
    tag: "Projects completed",
    tagClass: "bg-tangerine -rotate-6",
    text: "Apartments, villas, gated communities, offices, hotels and hospitals.",
  },
  {
    art: "/images/art/family.webp",
    value: 470,
    suffix: "+",
    tag: "Happy customers",
    tagClass: "bg-bubblegum -rotate-12",
    text: "Families and businesses who wanted safety without giving up light, air or the view.",
  },
  {
    art: "/images/art/kit.webp",
    value: 8,
    suffix: " yrs",
    tag: "Experience",
    tagClass: "bg-violet-600 rotate-3",
    text: "A team of 20+ people handling inspection, fabrication, installation and after-service.",
  },
];

const Achievements = () => (
  <section className="bg-paper py-8 lg:py-16">
    <div className="mx-auto max-w-7xl divide-y divide-ink/10 px-4 sm:px-6 lg:px-8">
      {rows.map((row) => (
        <Reveal key={row.tag}>
          <div className="grid items-center gap-6 py-10 md:grid-cols-[11rem_1fr_16rem] md:gap-10">
            <Image src={row.art} alt="" width={360} height={360} className="h-32 w-32 rounded-2xl object-cover md:h-44 md:w-44" />
            <div className="relative justify-self-start">
              <span className={`absolute -top-2 left-8 z-10 whitespace-nowrap rounded-md px-3 py-1 text-xs text-white md:left-14 ${row.tagClass}`}>
                {row.tag}
              </span>
              <p className="text-7xl leading-none text-ink sm:text-8xl lg:text-9xl">
                <CountUp end={row.value} suffix={row.suffix} duration={2} enableScrollSpy scrollSpyOnce />
              </p>
            </div>
            <p className="text-sm leading-relaxed text-ink/65">{row.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Achievements;
