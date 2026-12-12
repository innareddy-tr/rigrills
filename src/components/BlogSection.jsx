"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SafeImage from "@/components/SafeImage";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";

const BlogSection = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchRecentBlogs() {
            try {
                // Fetch only the latest 3 blogs
                const res = await fetch("/api/blog?page=1&limit=6");
                const json = await res.json();
                if (json?.success) {
                    setBlogs(json.data || []);
                }
            } catch (error) {
                console.error("Failed to fetch recent blogs:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchRecentBlogs();
    }, []);

    if (!loading && blogs.length === 0) return null;

    return (
        <section className="bg-paper py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <Reveal>
                    <div className="mb-12 text-center">
                        <h2 className="text-4xl leading-[1.05] text-ink sm:text-5xl">From our blog</h2>
                        <p className="mx-auto mt-3 max-w-xl text-ink/60">
                            Tips on balcony safety, bird control and looking after your grills and nets.
                        </p>
                        <Link
                            href="/blog"
                            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-ink/10 bg-white px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink/40"
                        >
                            View all articles <ArrowRight size={16} />
                        </Link>
                    </div>
                </Reveal>

                <div className="grid md:grid-cols-3 gap-8">
                    {loading
                        ? // Skeleton Loading State
                        [...Array(3)].map((_, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-zinc-100 h-96 animate-pulse"
                            >
                                <div className="h-48 bg-zinc-200"></div>
                                <div className="p-6 space-y-3">
                                    <div className="h-4 bg-zinc-200 rounded w-1/3"></div>
                                    <div className="h-6 bg-zinc-200 rounded w-3/4"></div>
                                    <div className="h-4 bg-zinc-200 rounded w-full"></div>
                                </div>
                            </div>
                        ))
                        : blogs.slice(0, 3).map((blog, i) => (
                            <Reveal key={blog.id} delay={i * 90} className="h-full">
                                <Link
                                    href={`/blog/${blog.slug}`}
                                    className="group flex h-full flex-col overflow-hidden rounded-3xl bg-panel p-3 transition-transform duration-300 hover:-translate-y-2"
                                >
                                    <div className="relative h-52 w-full overflow-hidden rounded-2xl">
                                        <SafeImage
                                            src={blog.coverImage || "/images/site/services-hero.png"}
                                            alt={blog.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-violet-700 shadow-sm">
                                            {blog.tags?.[0] || "Insight"}
                                        </div>
                                    </div>

                                    <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                                        <div className="flex items-center gap-4 text-xs text-zinc-500 mb-3">
                                            <div className="flex items-center gap-1">
                                                <Calendar size={14} />
                                                <span>
                                                    {new Date(blog.createdAt).toLocaleDateString(
                                                        "en-US",
                                                        {
                                                            month: "short",
                                                            day: "numeric",
                                                            year: "numeric",
                                                        }
                                                    )}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock size={14} />
                                                <span>{blog.readTime || 3} min read</span>
                                            </div>
                                        </div>

                                        <h4 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-violet-600 transition-colors line-clamp-2">
                                            {blog.title}
                                        </h4>

                                        <p className="text-zinc-600 text-sm line-clamp-3 mb-4 flex-1">
                                            {blog.excerpt}
                                        </p>

                                        <div className="flex items-center text-violet-600 font-medium text-sm mt-auto group-hover:translate-x-1 transition-transform">
                                            Read Article <ArrowRight size={16} className="ml-1" />
                                        </div>
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                </div>

            </div>
        </section>
    );
};

export default BlogSection;
