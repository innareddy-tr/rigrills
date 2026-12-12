"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FiChevronDown, FiMenu, FiX, FiArrowRight } from "react-icons/fi";

const Navbar = () => {
  const pathname = usePathname();
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openedPath, setOpenedPath] = useState(pathname);

  // Close the mobile menu after navigating.
  if (openedPath !== pathname) {
    setOpenedPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const load = async (url, set) => {
      try {
        const data = await fetch(url).then((r) => r.json());
        if (data.success) set(data.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    load("/api/service/", setServices);
    load("/api/project/", setProjects);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    {
      href: "/services",
      label: "Services",
      children: services.slice(0, 5).map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    },
    {
      href: "/projects",
      label: "Projects",
      children: projects.slice(0, 4).map((p) => ({ label: p.name, href: `/projects/${p.slug}` })),
    },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));
  const chip = scrolled ? "bg-white shadow-md shadow-ink/10" : "";

  return (
    <header className={`site-header sticky top-0 z-40 w-full transition-colors duration-300 ${scrolled && !menuOpen ? "" : "bg-paper"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-1.5">
        <Link href="/" className={`flex shrink-0 items-center rounded-xl px-2 py-0.5 ${chip}`}>
          <Image src="/logo_c.png" alt="Reddy Anti Bird Solutions" width={600} height={600} className="h-8 md:h-9 w-auto" priority />
        </Link>

        <nav className={`hidden lg:flex items-center gap-1 rounded-xl p-0.5 ${scrolled ? "bg-white shadow-md shadow-ink/10" : "bg-panel"}`}>
          {links.map((l) => (
            <div key={l.href} className="group relative">
              <Link
                href={l.href}
                className={`flex items-center gap-1 rounded-lg px-4 py-1.5 text-[0.85rem] transition-colors hover:bg-ink/5 ${isActive(l.href) ? "bg-ink/5 text-violet-700 font-semibold" : "text-ink"}`}
              >
                {l.label}
                {l.children?.length > 0 && <FiChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />}
              </Link>
              {l.children?.length > 0 && (
                <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="w-64 rounded-2xl border border-ink/5 bg-white p-2 shadow-xl shadow-ink/10">
                    {l.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-violet-50 hover:text-violet-700">
                        {c.label}
                      </Link>
                    ))}
                    <Link href={l.href} className="mt-1 flex items-center gap-2 border-t border-ink/5 px-3 pt-3 pb-1 text-sm font-semibold text-violet-700">
                      See all <FiArrowRight />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/check-warranty" className={`hidden sm:inline-flex lg:hidden xl:inline-flex whitespace-nowrap rounded-lg px-3 py-1.5 text-[0.85rem] text-ink hover:text-violet-700 ${chip}`}>
            Check warranty
          </Link>
          <Link href="/get-started" className="hidden sm:inline-flex whitespace-nowrap rounded-lg bg-ink px-5 py-2 text-[0.85rem] text-white transition-colors hover:bg-violet-600">
            Get free quote
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className={`lg:hidden flex h-9 w-9 items-center justify-center rounded-lg text-ink ${scrolled ? "bg-white shadow-md shadow-ink/10" : "bg-panel"}`}
          >
            {menuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden absolute inset-x-0 top-full max-h-[75vh] overflow-y-auto border-t border-ink/5 bg-paper px-4 pb-5 pt-2 shadow-xl">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`block border-b border-ink/5 py-3 text-base ${isActive(l.href) ? "text-violet-700 font-semibold" : "text-ink"}`}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link href="/check-warranty" className="rounded-lg bg-panel px-4 py-3 text-center text-sm text-ink">Check warranty</Link>
            <Link href="/get-started" className="rounded-lg bg-ink px-4 py-3 text-center text-sm text-white">Get free quote</Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
