import React from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FiCheck } from "react-icons/fi";
import EnquiryForm from "@/components/EnquiryForm";
import Specializations from "@/components/Specializations";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF, CITIES } from "@/lib/contact";

const points = [
  "Invisible grills, bird nets, safety nets and ceiling cloth hangers",
  "A free site visit and a clear written quotation",
  "Fitted by our own team, made to your measurements",
  "Invoice and warranty card after installation",
];

const GetStartedPage = ({ need }) => (
  <main className="bg-paper">
    <section
      className="bg-violet-950 text-white"
      // faint vertical lines, like the grill cables we fit
      style={{ backgroundImage: "repeating-linear-gradient(90deg, rgb(255 255 255 / 0.07) 0 1px, transparent 1px 34px)" }}
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-14">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-white/60">
            <Link href="/" className="hover:text-white">Home</Link> / <span className="text-sun">Get started</span>
          </nav>
          <p className="mt-5 inline-block rounded-md bg-sun px-3 py-1 text-xs text-ink">Free site visit and quotation</p>
          <h1 className="mt-4 text-4xl leading-[1.08] sm:text-5xl">
            Make your home safer with <span className="text-sun">Reddy Anti Bird Solutions</span>
          </h1>
          <p className="mt-4 max-w-lg text-base text-white/75">
            Tell us about your balcony, window or site and send it straight to our team on WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-[#1f9d55] px-6 py-3 text-sm transition-colors hover:bg-[#178246]">
              <FaWhatsapp className="h-4 w-4" /> Chat on WhatsApp
            </a>
            <a href="#enquiry" className="rounded-lg border border-white/30 px-6 py-3 text-sm transition-colors hover:bg-white/10">
              Fill the form
            </a>
          </div>
          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-sm text-white/85">
                <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-sun" /> {point}
              </li>
            ))}
            <li className="flex gap-3 text-sm text-white/85">
              <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
              <span>Call <a href={PHONE_HREF} className="underline underline-offset-4">{PHONE_DISPLAY}</a> · {CITIES.join(", ")}</span>
            </li>
          </ul>
        </div>

        <div id="enquiry" className="scroll-mt-20">
          <EnquiryForm key={need} need={need} />
        </div>
      </div>
    </section>

    <Specializations />
  </main>
);

export default GetStartedPage;
