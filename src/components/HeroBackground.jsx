import React from "react";
import BirdFlock from "@/components/BirdFlock";

const CABLES = 34;

// [x, width, height] of each tower, in a 1200 x 200 drawing.
const towers = [
  [0, 58, 70], [64, 40, 112], [110, 70, 54], [186, 46, 138], [238, 62, 84], [308, 36, 60],
  [350, 54, 104], [412, 80, 46], [500, 44, 76], [552, 60, 40], [620, 48, 64], [676, 70, 44],
  [754, 42, 96], [802, 66, 58], [876, 50, 128], [934, 38, 82], [980, 72, 66], [1060, 44, 146],
  [1112, 88, 90],
];

const clouds = [
  "left-[6%] top-[14%] h-16 w-56",
  "left-[62%] top-[8%] h-12 w-44",
  "left-[34%] top-[58%] h-10 w-64",
  "left-[82%] top-[46%] h-14 w-48",
];

// A balcony view: sky and city at the back, pigeons outside, steel cables in front.
const HeroBackground = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-[#cfd8ff] via-[#ecebff] to-paper" />
    <div className="sun-glow absolute -top-24 right-[8%] h-72 w-72 rounded-full bg-sun/40 blur-3xl" />
    <div className="sun-glow absolute top-1/3 -left-20 h-64 w-64 rounded-full bg-bubblegum/20 blur-3xl [animation-delay:-4s]" />

    {clouds.map((cloud, i) => (
      <div key={cloud} className={`cloud absolute rounded-full bg-white/70 blur-2xl ${cloud}`} style={{ animationDelay: `${-i * 7}s` }} />
    ))}

    <svg className="absolute inset-x-0 bottom-0 h-16 w-full sm:h-24" viewBox="0 0 1200 200" preserveAspectRatio="none">
      {towers.map(([x, w, h], i) => (
        <g key={x}>
          <rect x={x} y={200 - h} width={w} height={h} rx="4" fill={i % 2 ? "#9aa6f0" : "#b6bef7"} opacity="0.45" />
          {Array.from({ length: Math.floor((h - 14) / 18) }, (_, row) => (
            <rect key={row} x={x + 9} y={200 - h + 10 + row * 18} width={w - 18} height="5" rx="2" fill="#fff" opacity="0.55" />
          ))}
        </g>
      ))}
    </svg>

    <BirdFlock className="absolute inset-0" />

    {/* Invisible-grill cables, held between a top and a bottom track */}
    <div className="absolute inset-x-0 top-1 bottom-3 flex justify-between px-3 sm:px-6">
      {Array.from({ length: CABLES }, (_, i) => (
        <span
          key={i}
          className={`cable relative h-full w-px bg-gradient-to-b from-ink/35 via-ink/15 to-ink/35 ${i % 2 ? "hidden sm:block" : ""}`}
          style={{ animationDelay: `${i * 35}ms` }}
        >
          <span className="absolute -left-[2px] -top-0.5 h-1.5 w-[5px] rounded-sm bg-ink/40" />
          <span className="absolute -bottom-0.5 -left-[2px] h-1.5 w-[5px] rounded-sm bg-ink/40" />
          {i % 4 === 0 && <span className="cable-glint absolute -left-px h-20 w-[3px] rounded-full" style={{ animationDelay: `${(i % 7) * 0.9}s` }} />}
        </span>
      ))}
    </div>
    <div className="steel-track absolute inset-x-0 top-0 h-1.5" />
    <div className="steel-track absolute inset-x-0 bottom-1.5 h-2" />
  </div>
);

export default HeroBackground;
