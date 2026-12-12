import React from "react";
import Link from "next/link";
import Image from "next/image";

const CtaSection = () => {
  return (
    <section id="cta" className="bg-paper py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center overflow-hidden rounded-[2.5rem] bg-peri lg:grid-cols-2">
          <div className="px-6 pt-12 text-center sm:px-10 lg:py-16">
            <h2 className="text-4xl leading-[1.05] text-white sm:text-5xl">
              Keep the view.
              <br />
              Lose the birds.
            </h2>
            <p className="mx-auto mt-5 max-w-sm text-[0.95rem] text-white/85">
              Book a free site visit. We measure your balcony and give you a clear, written quote.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/get-started" className="rounded-lg bg-white px-6 py-3 text-sm text-ink transition-colors hover:bg-sun">
                Book free site visit
              </Link>
              <Link href="/projects" className="rounded-lg border border-white/60 px-6 py-3 text-sm text-white transition-colors hover:bg-white/15">
                See our work
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <Image
              src="/images/art/cta.webp"
              alt="Pigeon sitting on a stack of safety net and steel cable"
              fill
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-cover [mask-image:radial-gradient(closest-side,black_80%,transparent)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
