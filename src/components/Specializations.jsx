"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import Reveal from "@/components/Reveal";

// Each illustration has a solid background, so the card takes the same colour.
const artFor = (title = "") => {
  const t = title.toLowerCase();
  if (t.includes("grill")) return { art: "/images/art/card-grill.webp", bg: "bg-tangerine" };
  if (/hanger|cloth|ceiling/.test(t)) return { art: "/images/art/card-hanger.webp", bg: "bg-[#6117f4]" };
  if (/bird|pigeon/.test(t)) return { art: "/images/art/card-net.webp", bg: "bg-bubblegum" };
  return { art: "/images/art/cta.webp", bg: "bg-peri" };
};

const ticker = Array.from({ length: 8 }, (_, i) => i);

const Specializations = () => {
  const isServicePage = usePathname() === "/services";
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/service/")
      .then((r) => r.json())
      .then((data) => data.success && setServices(data.data || []))
      .catch((err) => console.error("Failed to fetch services", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="services" className="overflow-x-clip bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="relative flex flex-wrap items-center justify-center gap-4 text-5xl text-ink sm:text-7xl lg:text-8xl">
            <Image
              src="/images/art/card-net.webp"
              alt=""
              width={96}
              height={96}
              className="float-y absolute -top-12 left-2 h-14 w-14 -rotate-12 rounded-2xl sm:left-16 sm:h-20 sm:w-20"
            />
            Services
            <span aria-hidden="true" className="block w-28 overflow-hidden rounded-xl bg-sun py-1 text-4xl text-white/70 sm:w-44 sm:text-6xl lg:text-7xl">
              <span className="marquee-track" style={{ "--marquee-speed": "14s" }}>
                {ticker.map((i) => (
                  <span key={i} className="px-3 font-bold">reddy</span>
                ))}
              </span>
            </span>
          </h2>
        </Reveal>

        <div className={`mt-16 grid items-start gap-5 sm:grid-cols-2 ${services.length === 3 ? "mx-auto max-w-5xl lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {loading &&
            [0, 1, 2, 3].map((i) => <div key={i} className="h-96 animate-pulse rounded-3xl bg-panel" />)}

          {services.map((service, i) => {
            const { art, bg } = artFor(service.title);
            return (
              <Reveal key={service.id} delay={i * 90} className={i % 2 ? "" : "lg:mt-12"}>
                <Link href={`/services/${service.slug}`} className="group flex flex-col rounded-3xl bg-panel p-3 transition-transform duration-300 hover:-translate-y-2">
                  <div className="px-2 pt-2 pb-5">
                    <h3 className="text-2xl leading-tight text-ink">{service.title}</h3>
                    {service.shortDescription && (
                      <p className="mt-2 line-clamp-3 text-sm text-ink/55">{service.shortDescription}</p>
                    )}
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {service.features?.slice(0, 3).map((f, j) => (
                        <li key={j} className="rounded-full border border-ink/15 bg-white px-2.5 py-0.5 text-xs text-ink/70">
                          {f.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`overflow-hidden rounded-2xl ${bg}`}>
                    <div className="relative aspect-square">
                      <Image
                        src={art}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                      />
                    </div>
                    <div className="flex items-end justify-between px-4 pb-4 text-white">
                      <span className="text-6xl leading-none">{String(i + 1).padStart(2, "0")}</span>
                      <FiArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {!isServicePage && (
          <div className="mt-10 text-center">
            <Link href="/services" className="inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm text-white transition-colors hover:bg-violet-600">
              All services <FiArrowRight />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Specializations;
