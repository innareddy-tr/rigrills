"use client";
import React from "react";
import Image from "next/image";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import GsapReveal from "@/components/GsapReveal";
import CtaSection from "@/components/CtaSection";
import Divider from "./Divider";

const ProjectDetails = ({ project }) => {

  if (!project) return null;

  return (
    <article className="bg-white relative">
      {/* HERO SECTION */}
  <section className="bg-paper pt-8 md:pt-14">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <nav className="mb-4 flex flex-wrap justify-center gap-2 text-xs text-ink/50" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-violet-700">Home</Link>/
              <Link href="/projects" className="hover:text-violet-700">Projects</Link>/
              <span className="text-ink">{project.name}</span>
            </nav>
            {project.category && <p className="inline-block rounded-md bg-sun px-3 py-1 text-xs text-ink">{project.category}</p>}
            <h1 className="mt-4 text-4xl leading-[1.04] text-ink sm:text-5xl lg:text-6xl">{project.name}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-ink/65">{project.description}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/get-started" className="rounded-lg bg-violet-600 px-7 py-3.5 text-sm text-white transition-colors hover:bg-violet-700">Get a free quote</Link>
              <Link href="/projects" className="rounded-lg border border-ink/10 bg-white px-7 py-3.5 text-sm text-ink transition-colors hover:border-ink/40">All projects</Link>
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
            <div className="relative aspect-[4/3] sm:aspect-[16/9]">
              <div className="absolute inset-0 rotate-[1.5deg] rounded-[2.5rem] bg-sun" />
              <div className="absolute inset-0 -rotate-[1.5deg] rounded-[2.5rem] bg-bubblegum" />
              <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] bg-panel">
                <SafeImage src={project.imgSource} alt={project.name} fill priority sizes="(min-width: 1152px) 1100px, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

      {/* KEY METRICS / QUICK FACTS */}
      <GsapReveal triggerOnView>
        <section className="py-16 bg-paper">
          <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { label: "Client", value: project.client },
              { label: "Location", value: project.location },
              { label: "Completed On", value: project.completedOn },
              { label: "Service Type", value: project.serviceType },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-panel p-6 rounded-3xl transform transition-all duration-300"
              >
                <h3 className="text-zinc-500 font-medium mb-2">
                  {item.label}
                </h3>
                <p className="text-xl font-bold text-violet-700">
                 {item.value instanceof Date ? item.value.toLocaleDateString() : item.value}
                </p>
              </div>
            ))}
          </div>
        </section>
      </GsapReveal>

      {/* COMBINED INFO GRID: SCOPE + BENEFITS + HIGHLIGHTS */}
      <GsapReveal triggerOnView>
        <section className="py-20 bg-paper">
          <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Scope */}
            {project.scope?.length > 0 && (
              <div>
                <h2 className="text-2xl font-medium text-ink mb-4">
                  Scope
                </h2>
                <ul className="space-y-2 text-zinc-700">
                  {project.scope.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2 text-violet-500 font-bold">•</span>{" "}
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Highlights */}
            {project.highlights?.length > 0 && (
              <div>
                <h2 className="text-2xl font-medium text-ink mb-4">
                  Highlights
                </h2>
                <ul className="space-y-2 text-zinc-700">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2 text-violet-500 font-bold">✔</span>{" "}
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Client Benefits */}
            {project.clientBenefits?.length > 0 && (
              <div>
                <h2 className="text-2xl font-medium text-ink mb-4">
                  Client Benefits
                </h2>
                <ul className="space-y-2 text-zinc-700">
                  {project.clientBenefits.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2 text-violet-500 font-bold">★</span>{" "}
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </GsapReveal>

      {/* GALLERY */}
      {project.images?.length > 0 && (
        <GsapReveal triggerOnView>
          <section className="py-20 bg-paper">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-3xl font-medium text-ink text-center mb-12">
                Gallery
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {project.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-md hover:shadow-xl transform transition duration-500"
                  >
                    <SafeImage
                      src={img.url}
                      alt={`${project.name} image ${idx + 1}`}
                      layout="fill"
                      objectFit="cover"
                      className="rounded-3xl"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </GsapReveal>
      )}

{/* CHALLENGES & SOLUTIONS – MINIMAL DESIGN */}
{project.challengesAndSolutions?.length > 0 && (
  <GsapReveal triggerOnView>
    <section className="py-20 bg-paper">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-medium text-ink text-center mb-12">
          Challenges & Solutions
        </h2>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
          {project.challengesAndSolutions.map((cs, idx) => (
            <div
              key={idx}
              className="rounded-3xl p-6 flex flex-col gap-4 transition-all duration-200 bg-panel"
            >
              {/* Challenge */}
              <div>
                <h3 className="text-lg font-medium text-red-500 mb-1">
                  Challenge
                </h3>
                <p className="text-zinc-700 text-base">{cs.challenge}</p>
              </div>
              <Divider/>

              {/* Solution */}
              <div>
                <h3 className="text-lg font-medium text-ink mb-1">
                  Solution
                </h3>
                <p className="text-zinc-700 text-base">{cs.solution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </GsapReveal>
)}


      {/* FINAL OUTCOME */}
      {project.finalOutcome && (
        <GsapReveal triggerOnView>
          <section className="py-20 bg-paper">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-4xl sm:text-5xl font-medium text-ink mb-6 relative inline-block">
                Final Outcome
                <span className="absolute left-1/2 transform -translate-x-1/2 -bottom-2 w-24 h-1 bg-violet-400 rounded-full"></span>
              </h2>
              <p className="text-zinc-700 text-lg">{project.finalOutcome}</p>
            </div>
          </section>
        </GsapReveal>
      )}

      {/* CTA */}
      <GsapReveal triggerOnView>
        <CtaSection
          cta={{
            text: "Get in touch today for reliable, durable installation!",
            buttonLabel: "Contact Us",
            link: "/contact",
          }}
        />
      </GsapReveal>
    </article>
  );
};

export default ProjectDetails;
