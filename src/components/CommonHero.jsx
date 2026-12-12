import React from "react";
import Image from "next/image";
import Link from "next/link";

const CommonHero = ({
  eyebrow = "",
  title,
  subtitle = "",
  primaryCta = { label: "Get a free quote", href: "/get-started" },
  secondaryCta = null,
  mediaSrc = null,
  mediaAlt = "",
}) => (
  <section className="bg-paper pt-8 md:pt-14">
    <div className="mx-auto max-w-4xl px-4 text-center">
      {eyebrow && (
        <p className="mb-4 inline-block rounded-md bg-sun px-3 py-1 text-xs text-ink">{eyebrow}</p>
      )}
      <h1 className="text-4xl leading-[1.04] text-ink sm:text-5xl lg:text-6xl">{title}</h1>
      {subtitle && <p className="mx-auto mt-5 max-w-xl text-base text-ink/65">{subtitle}</p>}
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {primaryCta && (
          <Link href={primaryCta.href} className="rounded-lg bg-violet-600 px-7 py-3.5 text-sm text-white transition-colors hover:bg-violet-700">
            {primaryCta.label}
          </Link>
        )}
        {secondaryCta && (
          <Link href={secondaryCta.href} className="rounded-lg border border-ink/10 bg-white px-7 py-3.5 text-sm text-ink transition-colors hover:border-ink/40">
            {secondaryCta.label}
          </Link>
        )}
      </div>
    </div>

    {mediaSrc && (
      <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two offset blocks behind the photo echo the stacked cards on the home page. */}
        <div className="relative aspect-[4/3] sm:aspect-[21/9]">
          <div className="absolute inset-0 rotate-[1.5deg] rounded-[2.5rem] bg-sun" />
          <div className="absolute inset-0 -rotate-[1.5deg] rounded-[2.5rem] bg-bubblegum" />
          <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] bg-panel">
            <Image src={mediaSrc} alt={mediaAlt || title || ""} fill priority sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    )}
  </section>
);

export default CommonHero;
