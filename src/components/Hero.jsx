"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const slides = [
  {
    src: "/images/premium_apartment.png",
    alt: "Long apartment balcony fitted with invisible grills, looking out over the sea",
    label: "Invisible grills for high-rise balconies",
    frame: "bg-peri",
    dot: "bg-peri",
  },
  {
    src: "/images/balcony2.png",
    alt: "Balcony with a wooden deck and chairs behind invisible grill cables",
    label: "Sit out without worry",
    frame: "bg-bubblegum",
    dot: "bg-bubblegum",
  },
  {
    src: "/images/site/services-hero.png",
    alt: "Sunlit balcony with invisible grills, plants and a ceiling cloth hanger",
    label: "Grills and cloth hangers, one tidy balcony",
    frame: "bg-sun",
    dot: "bg-sun",
  },
];

// Where a card sits while it waits its turn: 0 is in focus, 1 and 2 are behind it.
const depth = [
  { rotate: 0, scale: 1, y: 0, filter: "blur(0px)" },
  { rotate: -3, scale: 0.96, y: 18, filter: "blur(3px)" },
  { rotate: 3, scale: 0.92, y: 36, filter: "blur(5px)" },
];

const Hero = () => {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const [active, setActive] = useState(0);

  // The stage stays pinned while scrolling; each card leaves and the next comes into focus.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = cardRefs.current;
      cards.forEach((card, i) => gsap.set(card, depth[i]));

      const headerHeight = () => document.querySelector(".site-header")?.offsetHeight || 0;
      const timeline = gsap.timeline({
        defaults: { duration: 1, ease: "power1.inOut" },
        scrollTrigger: {
          trigger: stageRef.current,
          start: () => `top ${headerHeight()}px`,
          end: "+=200%",
          pin: true,
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.min(slides.length - 1, Math.round(self.progress * (slides.length - 1)))),
        },
      });

      for (let out = 0; out < cards.length - 1; out++) {
        timeline.to(cards[out], { yPercent: -130, rotate: -8, ease: "power1.in" });
        for (let i = out + 1; i < cards.length; i++) {
          timeline.to(cards[i], depth[i - out - 1], "<");
        }
        timeline.to({}, { duration: 0.35 }); // hold the focused card for a moment
      }
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="home" className="bg-paper">
      <div className="mx-auto max-w-5xl px-4 pt-10 text-center md:pt-16">
        <h1 className="text-[2.7rem] leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
          Balcony safety without
          <br className="hidden sm:block" /> losing the view
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-ink/65">
          Invisible grills, anti-bird nets and safety nets, measured and installed by our own team.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="rounded-lg bg-violet-600 px-7 py-3.5 text-sm text-white transition-colors hover:bg-violet-700">
            Get a free quote
          </Link>
          <Link href="/projects" className="rounded-lg border border-ink/10 bg-white px-7 py-3.5 text-sm text-ink transition-colors hover:border-ink/40">
            See our work
          </Link>
        </div>
      </div>

      <div ref={stageRef} className="relative flex h-[32rem] sm:h-[calc(100svh-5rem)] flex-col items-center justify-center gap-3 overflow-hidden motion-reduce:h-auto motion-reduce:py-10">
        {/* 80% of the screen, never edge to edge. */}
        <div className="relative aspect-[3/4] w-[80%] max-w-[90rem] sm:aspect-auto sm:h-[91%] motion-reduce:flex motion-reduce:aspect-auto motion-reduce:h-auto motion-reduce:flex-col motion-reduce:gap-4">
          {slides.map((slide, i) => (
            <figure
              key={slide.src}
              ref={(el) => { cardRefs.current[i] = el; }}
              style={{ zIndex: slides.length - i }}
              className={`absolute inset-0 rounded-[2rem] p-1 shadow-2xl shadow-ink/15 sm:rounded-[2.5rem] sm:p-1.5 motion-reduce:relative motion-reduce:aspect-video ${slide.frame}`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] sm:rounded-[2.2rem]">
                <Image src={slide.src} alt={slide.alt} fill priority={i === 0} sizes="80vw" className="object-cover" />
              </div>
              <figcaption className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto rounded-xl bg-white/95 px-4 py-2 text-sm text-ink shadow-lg">
                {slide.label}
              </figcaption>
            </figure>
          ))}
        </div>
        <div aria-hidden="true" className="flex gap-2 motion-reduce:hidden">
          {slides.map((slide, i) => (
            <span key={slide.src} className={`h-2 rounded-full transition-all duration-300 ${slide.dot} ${i === active ? "w-12" : "w-4 opacity-40"}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
