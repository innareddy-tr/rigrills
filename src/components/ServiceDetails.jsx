'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SafeImage from "@/components/SafeImage";
import GsapReveal from '@/components/GsapReveal';
import Testimonials from '@/components/Testimonials';
import CtaSection from '@/components/CtaSection';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Divider from '@/components/Divider';
import ReadOnlyEditor from '@/components/tiptap-templates/simple/read-only-editor';

const ServiceDetails = ({ service }) => {
  const [openFaq, setOpenFaq] = useState(null);

  if (!service) return null;

  const {
    title,
    shortTitle,
    shortDescription,
    description,
    imageUrl,
    priceRange,
    moreInfoUrl,
    features,
    specifications,
    applications,
    gallery,
    faqs,
    testimonials,
    callToAction,
  } = service;

  // Helper to safely parse JSON if description is a stringified JSON
  const getParsedContent = (content) => {
    if (typeof content === 'object' && content !== null) return content;
    if (typeof content === 'string') {
      try {
        const parsed = JSON.parse(content);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      } catch (e) {
        // Not JSON, return as is (plain text)
      }
    }
    return content;
  };

  const descriptionContent = getParsedContent(description);

  let comparisonTable = service.comparisonTable;
  if (typeof comparisonTable === 'string') {
    try {
      comparisonTable = JSON.parse(comparisonTable);
    } catch {
      comparisonTable = null;
    }
  }

  return (
    <article className="bg-white relative">

      {/* HERO SECTION */}
        <section className="bg-paper pt-8 md:pt-14">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <p className="inline-block rounded-md bg-sun px-3 py-1 text-xs text-ink">Service</p>
            <h1 className="mt-4 text-4xl leading-[1.04] text-ink sm:text-5xl lg:text-6xl">{title}</h1>
            {shortTitle && <p className="mt-3 text-lg text-ink">{shortTitle}</p>}
            <p className="mx-auto mt-5 max-w-2xl text-base text-ink/65">{shortDescription}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={callToAction?.link || '/contact'} className="rounded-lg bg-violet-600 px-7 py-3.5 text-sm text-white transition-colors hover:bg-violet-700">
                {callToAction?.buttonLabel || 'Request a quote'}
              </a>
              <Link href="/projects" className="rounded-lg border border-ink/10 bg-white px-7 py-3.5 text-sm text-ink transition-colors hover:border-ink/40">See our work</Link>
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
            <div className="relative aspect-[4/3] sm:aspect-[16/9]">
              <div className="absolute inset-0 rotate-[1.5deg] rounded-[2.5rem] bg-sun" />
              <div className="absolute inset-0 -rotate-[1.5deg] rounded-[2.5rem] bg-bubblegum" />
              <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] bg-panel">
                <SafeImage src={imageUrl} alt={title} fill priority sizes="(min-width: 1152px) 1100px, 100vw" className="object-cover" unoptimized />
              </div>
            </div>
          </div>
        </section>

      {/* DESCRIPTION */}
      <GsapReveal triggerOnView>
        <section className="py-24 bg-paper">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-6">
              <h2 className="text-4xl sm:text-5xl font-medium text-ink relative inline-block">
                Service Overview
                <span className="absolute left-1/2 transform -translate-x-1/2 -bottom-2 w-24 h-1 bg-violet-400 rounded-full"></span>
              </h2>
            </div>

            <div className="prose prose-lg max-w-none prose-headings:text-zinc-900 prose-p:text-zinc-700">
              <ReadOnlyEditor content={descriptionContent} />
            </div>

            {/* Optional visual accent: floating abstract shape */}
            <div className="mt-10 relative">
              <div className="absolute -top-10 left-1/4 w-20 h-20 bg-violet-100 rounded-full opacity-30 animate-pulse"></div>
              <div className="absolute -bottom-10 right-1/4 w-32 h-32 bg-violet-200 rounded-full opacity-20 animate-pulse"></div>
            </div>
          </div>
        </section>
      </GsapReveal>


      {/* GALLERY */}
      {gallery?.length > 0 && (
        <GsapReveal triggerOnView>
          <section className="py-20 bg-paper">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-3xl font-medium text-ink text-center mb-12">
                Gallery
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {gallery.map((img, index) => (
                  <div
                    key={index}
                    className="relative aspect-[4/3] hover:shadow-xl rounded-3xl overflow-hidden shadow-lg transform transition duration-500"
                  >
                    <Image
                      src={img}
                      alt={`${title} image ${index + 1}`}
                      layout="fill"
                      objectFit="cover"
                      className="rounded-3xl"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </GsapReveal>
      )}



      {/* SUB-SERVICES */}
      {service.subServices?.length > 0 && (
        <GsapReveal triggerOnView>
          <section className="py-20 bg-paper">
            <div className="max-w-7xl mx-auto px-6">

              <h2 className="text-4xl font-medium text-ink text-center mb-12">
                {service.title} — Options & Variants
              </h2>

              <Tabs defaultValue={service.subServices[0].slug} className="w-full">

                {/* TAB HEADERS */}
                <TabsList className="w-fit mx-auto flex flex-col md:flex-row overflow-x-hidden border-b bg-zinc-50 rounded-4xl p-2 min-h-fit">
                  {service.subServices.map((sub) => (
                    <React.Fragment key={sub.slug}>
                      <TabsTrigger
                        value={sub.slug}
                        className="px-6 py-3 whitespace-nowrap data-[state=active]:bg-violet-600 data-[state=active]:text-white font-semibold rounded-3xl transition"
                      >
                        {sub.title}
                      </TabsTrigger>

                      {/* Divider only on mobile */}
                      <Divider className="md:hidden" md={true} />
                    </React.Fragment>
                  ))}
                </TabsList>


                {/* TAB CONTENT */}
                {service.subServices.map((sub, index) => (
                  <TabsContent key={index} value={sub.slug} className="pt-10 bg-violet-50 p-4 rounded-xl">

                    {/* TOP SECTION */}
                    <div className="grid lg:grid-cols-2 gap-10">

                      {/* IMAGE */}
                      <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                        <SafeImage
                          src={sub.imageUrl || "/logo_c.png"}
                          alt={sub.title}
                          fill
                          className="object-cover rounded-3xl"
                          unoptimized
                        />
                      </div>

                      {/* BASIC INFO */}
                      <div className="flex flex-col justify-center">
                        <h3 className="text-3xl font-medium text-ink mb-4">{sub.title}</h3>
                        <p className="text-zinc-700 text-lg leading-relaxed">{sub.description}</p>

                        {/* CTA */}
                        <div className="mt-8">
                          <a
                            href="/contact"
                            className="px-8 py-3 rounded-xl bg-violet-600 text-white font-semibold hover:bg-violet-700 transition"
                          >
                            Enquire now
                          </a>
                        </div>
                      </div>

                    </div>

                    {/* SUBSERVICE FEATURES */}
                    {sub.features?.length > 0 && (
                      <div className="mt-12">
                        <h4 className="text-2xl font-medium text-ink mb-8">Key Features</h4>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                          {sub.features.map((feature, idx) => (
                            <div
                              key={idx}
                              className="relative flex items-start gap-3 p-4 bg-panel rounded-3xl transition-shadow duration-300"
                            >
                              <span className="mt-2 w-2.5 h-2.5 bg-violet-500 rounded-full flex-shrink-0"></span>

                              <div>
                                <h5 className="text-ink font-medium mb-1 text-sm sm:text-base">
                                  {feature.title}
                                </h5>
                                <p className="text-zinc-700 text-sm leading-relaxed">{feature.detail}</p>
                              </div>

                              <span className="absolute top-3 right-3 text-violet-200 font-bold text-xs select-none">
                                {idx + 1}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* SUBSERVICE SPECIFICATIONS & APPLICATIONS */}
                    {(sub.specifications?.length > 0 || sub.applications?.length > 0) && (
                      <div className="mt-12 grid lg:grid-cols-2 gap-12">

                        {/* SPECIFICATIONS */}
                        {sub.specifications?.length > 0 && (
                          <div>
                            <h4 className="text-2xl font-medium text-ink mb-6">
                              Technical Specifications
                            </h4>
                            <dl className="space-y-4">
                              {sub.specifications.map((spec, idx) => (
                                <div
                                  key={spec.id ?? idx}
                                  className="flex justify-between items-start gap-4 border-b border-zinc-200 pb-2"
                                >
                                  <dt className="text-zinc-600 font-medium capitalize text-sm">
                                    {spec.key.replace(/([A-Z])/g, " $1")}
                                  </dt>
                                  <dd className="text-zinc-900 font-semibold text-sm text-right">
                                    {spec.value}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        )}

                        {/* APPLICATIONS */}
                        {sub.applications?.length > 0 && (
                          <div>
                            <h4 className="text-2xl font-medium text-ink mb-6">Applications</h4>
                            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                              {sub.applications.map((app, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-zinc-800 text-sm font-medium">
                                  <span className="w-2.5 h-2.5 bg-violet-500 rounded-full flex-shrink-0 mt-1"></span>
                                  {app}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                      </div>
                    )}


                    {/* FAQ */}
                    {sub.faqs?.length > 0 && (
                      <div className="mt-16">
                        <h4 className="text-2xl font-medium text-ink mb-6">FAQs</h4>

                        <div className="space-y-4">
                          {sub.faqs.map((faq, idx) => (
                            <div key={idx} className="bg-panel p-5 rounded-3xl">
                              <h5 className="font-medium text-ink">{faq.question}</h5>
                              <p className="text-zinc-600 mt-2">{faq.answer}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* WARRANTY COMPONENTS */}
                    {sub.warrantyComponents?.length > 0 && (
                      <div className="mt-16">
                        <h4 className="text-2xl font-medium text-ink mb-6">Warranty Information</h4>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                          {sub.warrantyComponents.map((wc, idx) => (
                            <div key={idx} className="p-6 bg-panel rounded-3xl">
                              <h5 className="text-ink font-medium">{wc.label}</h5>
                              <p className="text-zinc-600 mt-2">{wc.conditions}</p>
                              <p className="mt-3 font-medium text-zinc-800">
                                Duration: {wc.durationMonths} months
                              </p>
                              {wc.info && (
                                <p className="text-sm text-zinc-500 mt-2">{wc.info}</p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </TabsContent>
                ))}

              </Tabs>

            </div>
          </section>
        </GsapReveal>
      )}


      {/* FEATURES */}
      {features?.length > 0 && (
        <GsapReveal triggerOnView>
          <section className="py-20 bg-paper">
            <div className="max-w-6xl mx-auto px-6">

              <h2 className="text-3xl font-medium text-ink mb-12 text-center sm:text-left">
                Highlights & Key Features
              </h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="relative flex items-start gap-4 p-6 bg-panel rounded-3xl transition-shadow duration-300"
                  >
                    {/* Subtle accent dot */}
                    <span className="mt-2 w-3 h-3 bg-violet-600 rounded-full flex-shrink-0"></span>

                    <div>
                      <h3 className="text-ink font-medium mb-1 text-lg">
                        {feature.title}
                      </h3>
                      <p className="text-zinc-700 text-sm leading-relaxed">
                        {feature.detail}
                      </p>
                    </div>

                    {/* Optional subtle numbering in top-right */}
                    <span className="absolute top-4 right-4 text-violet-200 font-bold text-sm select-none">
                      {index + 1}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </section>
        </GsapReveal>
      )}



      {/* COMPARISON TABLE */}
      {comparisonTable?.columns?.length > 0 && (
        <GsapReveal triggerOnView>
          <section className="py-20 bg-paper">
            <div className="max-w-6xl mx-auto px-6">
              <h2 className="text-3xl font-medium text-ink mb-12 text-center">
                Comparison
              </h2>
              <div className="overflow-x-auto rounded-xl border border-zinc-200 shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-violet-50 text-violet-900 border-b border-zinc-200">
                      {comparisonTable.columns.map((colRaw, i) => {
                        const col = typeof colRaw === 'string' ? { label: colRaw } : colRaw;
                        const widthStyle = col.width ? { width: `${(col.width / 12) * 100}%` } : {};

                        return (
                          <th
                            key={i}
                            className={`px-6 py-4 font-semibold text-lg whitespace-nowrap ${col.isKey ? 'bg-violet-100 text-violet-800' : ''}`}
                            style={widthStyle}
                          >
                            {col.label}
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-zinc-50 transition-colors">
                        {row.map((cell, cIdx) => {
                          const colRaw = comparisonTable.columns[cIdx];
                          const col = typeof colRaw === 'string' ? { label: colRaw } : colRaw;

                          let cellClass = "px-6 py-4 text-zinc-700";
                          if (col.isKey) cellClass += " bg-violet-50/30 font-medium";
                          if (col.highlight) cellClass += " font-bold";

                          if (col.type === 'positive') cellClass += " text-green-600";
                          else if (col.type === 'negative') cellClass += " text-red-500";

                          return (
                            <td key={cIdx} className={cellClass}>
                              {cell}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </GsapReveal>
      )}

      {(specifications || applications?.length > 0) && (
        <GsapReveal triggerOnView>
          <section className="py-20 bg-paper">
            <div className="max-w-6xl mx-auto px-6">

              <div className="grid lg:grid-cols-2 gap-16">

                {/* SPECIFICATIONS */}
                {specifications && (
                  <div>
                    <h2 className="text-3xl font-medium text-ink mb-8">
                      Technical Specifications
                    </h2>

                    <dl className="space-y-5">
                      {specifications.map((spec, idx) => (
                        <div
                          key={spec.id ?? idx}
                          className="flex items-start justify-between gap-6 border-b border-zinc-200 pb-4"
                        >
                          <dt className="text-zinc-600 font-medium capitalize">
                            {spec.key.replace(/([A-Z])/g, " $1")}
                          </dt>
                          <dd className="text-zinc-900 font-semibold text-right">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {/* APPLICATIONS */}
                {applications?.length > 0 && (
                  <div>
                    <h2 className="text-3xl font-medium text-ink mb-8">
                      Applications
                    </h2>

                    <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                      {applications.map((app, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-3 text-zinc-800 font-medium"
                        >
                          <span className="w-2 h-2 bg-violet-600 rounded-full"></span>
                          {app}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>
            </div>
          </section>
        </GsapReveal>
      )}




      {/* FAQ ACCORDION */}
      {faqs?.length > 0 && (
        <GsapReveal triggerOnView>
          <section className="py-20 bg-paper">
            <div className="max-w-4xl mx-auto px-6">
              <h2 className="text-3xl font-medium text-ink text-center mb-12">
                Frequently Asked Questions
              </h2>

              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className={`border border-zinc-200 rounded-xl overflow-hidden transition-shadow duration-300 ${openFaq === idx ? "shadow-lg" : "shadow-sm"
                      }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex justify-between items-center p-5 bg-white focus:outline-none"
                    >
                      <h3 className="text-ink font-medium text-left text-lg">
                        {faq.question}
                      </h3>
                      <span
                        className={`transform transition-transform duration-300 text-violet-600`}
                      >
                        {openFaq === idx ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`transition-all duration-300 bg-white px-5 ${openFaq === idx ? "max-h-96 py-4" : "max-h-0 py-0"
                        } overflow-hidden`}
                    >
                      <p className="text-zinc-700 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>

                    {/* Optional accent line */}
                    {openFaq === idx && (
                      <div className="absolute left-0 top-0 w-1 h-full bg-violet-500 rounded-tr-xl rounded-br-xl"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </GsapReveal>
      )}


      {/* TESTIMONIALS */}
      {testimonials?.length > 0 && (
        <GsapReveal triggerOnView>
          <Testimonials testimonials={testimonials} />
        </GsapReveal>
      )}

      {/* CTA SECTION */}
      <GsapReveal triggerOnView>
        <CtaSection
          cta={{
            text: callToAction?.text || 'Get in touch today for reliable, durable installation!',
            buttonLabel: callToAction?.buttonLabel || 'Contact Us',
            link: callToAction?.link || '/contact',
          }}
        />
      </GsapReveal>
    </article>
  );
};

export default ServiceDetails;
