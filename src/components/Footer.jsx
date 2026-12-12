"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SocialRow } from "@/components/SocialLinks";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, CITIES } from "@/lib/contact";

const pages = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Get started", href: "/get-started" },
  { label: "Check warranty", href: "/check-warranty" },
];

const Footer = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("/api/service/")
      .then((r) => r.json())
      .then((data) => data.success && setServices(data.data || []))
      .catch((err) => console.error("Failed to fetch services for footer", err));
  }, []);

  return (
    <footer className="bg-paper text-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-10">
        <div className="flex flex-col gap-6 border-b border-ink/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <nav className="flex flex-wrap gap-x-10 gap-y-3 text-[0.9rem]">
            {pages.map((p) => (
              <Link key={p.href} href={p.href} className="hover:text-violet-700">
                {p.label}
              </Link>
            ))}
          </nav>
          <SocialRow />
        </div>

        <div className="grid gap-10 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image src="/logo_c.png" alt="Reddy Anti Bird Solutions" width={240} height={240} className="h-12 w-auto" />
            <p className="mt-4 max-w-sm text-[0.85rem] leading-relaxed text-ink/60">
              Anti-bird nets, invisible grills, safety nets and ceiling cloth hangers, measured and
              installed for homes and commercial buildings.
            </p>
          </div>

          <div>
            <p className="text-[0.95rem] font-semibold">Services</p>
            <ul className="mt-4 space-y-2 text-[0.85rem] text-ink/60">
              {services.length > 0 ? (
                services.slice(0, 5).map((s) => (
                  <li key={s.id}>
                    <Link href={`/services/${s.slug}`} className="hover:text-violet-700">{s.title}</Link>
                  </li>
                ))
              ) : (
                <li><Link href="/services" className="hover:text-violet-700">All services</Link></li>
              )}
            </ul>
          </div>

          <div>
            <p className="text-[0.95rem] font-semibold">Get in touch</p>
            <ul className="mt-4 space-y-2 text-[0.85rem] text-ink/60">
              <li><a href={PHONE_HREF} className="hover:text-violet-700">{PHONE_DISPLAY}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="break-all hover:text-violet-700">{EMAIL}</a></li>
              <li>{CITIES.join(" · ")}</li>
            </ul>
          </div>
        </div>

        {/* Extra bottom space keeps the floating buttons off the last line on phones. */}
        <p className="border-t border-ink/10 pt-6 pb-14 sm:pb-0 text-xs text-ink/50">
          © {new Date().getFullYear()} Reddy Anti Bird Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
