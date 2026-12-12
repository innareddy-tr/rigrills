import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import Reveal from "@/components/Reveal";
import { CONCERNS } from "@/lib/concerns";

// Same card as the services section: text on a grey panel, then a colour block with the artwork and its number.
const ProtectionGallery = () => (
  <section id="protection" className="bg-paper py-12 lg:py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="text-center text-4xl leading-[1.05] text-ink sm:text-5xl">What we protect you from</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-base text-ink/60">
          Pick the problem you want solved and tell us about your space.
        </p>
      </Reveal>

      <div className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CONCERNS.map((item, i) => (
          <Reveal key={item.key} delay={(i % 3) * 90} className={i % 3 === 1 ? "" : "lg:mt-10"}>
            <Link
              href={`/get-started?need=${item.key}#enquiry`}
              className="group flex flex-col rounded-3xl bg-panel p-3 transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="px-2 pb-5 pt-2">
                <h3 className="text-2xl leading-tight text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-ink/55 sm:min-h-[3.5rem]">{item.text}</p>
              </div>
              <div className={`overflow-hidden rounded-2xl ${item.tone}`}>
                <div className="relative aspect-square">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-110"
                  />
                </div>
                <div className="relative flex items-end justify-between px-4 pb-4">
                  <span className="text-6xl leading-none">{String(i + 1).padStart(2, "0")}</span>
                  <FiArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default ProtectionGallery;
