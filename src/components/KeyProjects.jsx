'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import SafeImage from "@/components/SafeImage";

const toCard = (project) => ({
  id: project.id,
  slug: project.slug,
  imgSource: project.imgSource,
  title: project.name,
  description: project.description,
  location: project.location,
  category: project.serviceType || project.category,
});

const KeyProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchKeyProjects = async () => {
      try {
        const res = await fetch('/api/project/key-project/');
        const result = await res.json();
        let list = result.success ? result.data : [];

        // No project flagged as "key" yet: show the latest projects instead.
        if (!list.length) {
          const all = await fetch('/api/project/').then((r) => r.json());
          list = all.success ? all.data : [];
        }

        setProjects(list.slice(0, 3).map(toCard));
      } catch (error) {
        console.error('Failed to fetch key projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchKeyProjects();
  }, []);

  if (!loading && projects.length === 0) return null;

  return (
    <section id="projects" className="bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl leading-[1.05] text-ink sm:text-5xl">
            Recent work
          </h2>
          <p className="mt-3 text-ink/60">A few of the sites we have protected.</p>
          <Link
            href="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-ink/10 bg-white px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink/40"
          >
            All projects <FiArrowUpRight />
          </Link>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? [0, 1, 2].map((i) => (
                <div key={i} className="aspect-[4/5] rounded-3xl bg-zinc-200/70 animate-pulse" />
              ))
            : projects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.slug}`}
                  className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-zinc-900"
                >
                  <SafeImage
                    alt={p.title}
                    src={p.imgSource || '/images/site/projects-hero.png'}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    {p.category && (
                      <span className="inline-block max-w-full truncate rounded-full bg-white px-3 py-1 text-xs text-ink">
                        {p.category}
                      </span>
                    )}
                    <h3 className="mt-3 text-xl font-bold text-white leading-snug">{p.title}</h3>
                    {p.location && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-zinc-300">
                        <FiMapPin className="h-4 w-4" /> {p.location}
                      </p>
                    )}
                    <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-white/90 group-hover:text-violet-300 transition-colors">
                      View project
                      <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
};

export default KeyProjects;
