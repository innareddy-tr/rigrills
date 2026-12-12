import React from "react";
import Image from "next/image";

const clients = [
  { name: "JLL", logo: "/images/partners/JLL.png" },
  { name: "Aparna Constructions", logo: "/images/partners/aparna.png" },
  { name: "Crystal", logo: "/images/partners/crystal.png" },
  { name: "IIT Madras", logo: "/images/partners/iit_madras.png" },
  { name: "Imperial Heights", logo: "/images/partners/imperial_heights.png" },
  { name: "KIMS Hospitals", logo: "/images/partners/kims.png" },
  { name: "Saket", logo: "/images/partners/saket.png" },
  { name: "The Bridge School", logo: "/images/partners/the_bridge_school.png" },
  { name: "Vasavi Groups", logo: "/images/partners/vasavi_groups.png" },
];

const OurPartners = () => (
  <section className="overflow-hidden bg-paper py-14">
    <h2 className="px-4 text-center text-2xl text-ink sm:text-3xl">Trusted on sites across the city</h2>
    <div className="relative mt-8 overflow-hidden">
      <div className="marquee-track items-center" style={{ "--marquee-speed": "40s" }}>
        {/* The list is rendered twice so the loop has no gap. */}
        {[...clients, ...clients].map((client, i) => (
          <div key={i} aria-hidden={i >= clients.length} className="relative mr-4 h-24 w-44 rounded-2xl bg-panel">
            <Image src={client.logo} alt={client.name} fill sizes="176px" className="object-contain p-4" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default OurPartners;
