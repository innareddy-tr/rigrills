import React from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";

const Chip = ({ src }) => (
  <Image
    src={src}
    alt=""
    width={80}
    height={80}
    className="mx-1 inline-block h-[0.95em] w-[0.95em] rounded-full object-cover align-[-0.12em]"
  />
);

const Statement = () => (
  <section className="bg-paper py-16 lg:py-24">
    <Reveal>
      <p className="mx-auto max-w-4xl px-4 text-center text-3xl leading-[1.2] text-ink sm:text-4xl lg:text-5xl">
        Reddy Anti Bird Solutions fits invisible grills <Chip src="/images/art/card-grill.webp" /> and nets
        that keep birds out <Chip src="/images/art/card-net.webp" /> and your family safe{" "}
        <Chip src="/images/art/family.webp" /> without shutting out the sky.
      </p>
    </Reveal>
  </section>
);

export default Statement;
