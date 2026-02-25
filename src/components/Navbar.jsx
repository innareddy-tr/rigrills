"use client"
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaArrowRight, FaChevronRight } from 'react-icons/fa';
import Image from 'next/image';
import { useMediaQuery } from "@mui/material";

const Navbar = ({
  variant = "light",
  showUtilityBar = true,
  phone = "+91 9676282296",
  email = "reddyantibirdsolutions@gmail.com ",
  socials = [
    { label: "Instagram", href: "https://www.instagram.com/reddy_antibird_solutions/" },
    { label: "Facebook", href: "https://facebook.com/ReddyAntibirdSolutions" },
  ],
  cta = [{ label: "Get Quote", href: "#cta" }, { label: "Check Warranty", href: "/check-warranty" }],
}) => {
  const router = useRouter();
  const pathname = usePathname()
  const [isUtilityBarVisible, setUtilityBarVisible] = useState(showUtilityBar)
  const toggleUtilityBar = () => setUtilityBarVisible(!isUtilityBarVisible)
  const isMobile = useMediaQuery("(max-width:750px)");
  const [services, setServices] = useState([]);
  const [projectsData, setProjectsData] = useState([]);

  useEffect(() => {
    const fetchServicesAndProjects = async () => {
      try {
        const res_s = await fetch("/api/service/");
        const res_p = await fetch("/api/project/");
        const data_s = await res_s.json();
        const data_p = await res_p.json();
        if (data_s.success && data_p.success) {
          setServices(data_s.data || []);
          setProjectsData(data_p.data || []);
        }
      } catch (err) {
        console.log(err.message);
      }
    }
    fetchServicesAndProjects();
  }, [])

  const socialIcons = {
    Instagram: <FaInstagram className="h-4 w-4 text-white" />,
    Facebook: <FaFacebookF className="h-4 w-4  text-white" />,
    LinkedIn: <FaLinkedinIn className="h-4 w-4 text-white" />,
  };

  const isDark = variant === 'dark'
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const headerClass = `sticky top-0 z-40 w-full transition-all duration-500 border-b ${isDark ? 'bg-gray-900/60 border-gray-800 backdrop-blur-lg' :
    scrolled ? 'bg-white/90 border-gray-200 backdrop-blur-xl shadow-md' :
      'bg-white/50 border-transparent backdrop-blur-md'}`

  const utilLink = 'text-gray-300 hover:text-white transition-colors duration-200'
  const linkBase = isDark ? "text-sm text-white/90 hover:text-white transition duration-300 ease-in-out font-medium" :
    "text-sm text-gray-700 hover:text-teal-700 transition duration-300 ease-in-out font-medium"
  const active = isDark ? "text-white" : "text-teal-700"
  const ctaClass = isDark ?
    "hidden sm:inline-flex rounded-full border border-white/70 px-5 py-2 text-sm font-semibold text-white hover:bg-white hover:text-teal-900 transition duration-300" :
    "hidden sm:inline-flex rounded-full bg-gradient-to-r from-teal-600 to-teal-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-teal-500/30 hover:shadow-teal-500/40 hover:-translate-y-0.5 transition duration-300 ease-in-out"

  const navRef = useRef(null)
  const linkRefs = useRef([])
  const [underline, setUnderline] = useState({ left: 0, width: 0, visible: false })

  const links = [
    { href: "/", label: "Home", active: pathname === "/" },
    { href: "/about", label: "About", active: pathname?.includes("/about") },
    {
      href: "/services",
      label: "Services",
      active: pathname?.includes("/services"),
      children: [
        ...services.slice(0, 4).map(s => ({ label: s.title, href: `/services/${s.slug}` })),
        { label: "See All", href: "/services" },
      ],
    },
    {
      href: "/projects",
      label: "Projects",
      active: pathname?.includes("/projects"),
      children: [
        ...projectsData.slice(0, 4).map(p => ({ label: p.name, href: `/projects/${p.slug}` })),
        { label: "See All", href: "/projects" },
      ],
    },
    { href: "/contact", label: "Contact", active: pathname?.includes("/contact") },
    { href: "/blog", label: "Blog", active: pathname?.includes("/blog") },
  ];

  const recalcUnderline = () => {
    // ... logic remains same, mostly likely handled by existing code but I'm rewriting block to be safe
    const container = navRef.current
    if (!container) return
    const idx = links.findIndex(l => l.active)
    if (idx === -1 || !linkRefs.current[idx]) {
      setUnderline(u => ({ ...u, visible: false }))
      return
    }
    const linkEl = linkRefs.current[idx]
    const cRect = container.getBoundingClientRect()
    const lRect = linkEl.getBoundingClientRect()
    const left = lRect.left - cRect.left
    const width = lRect.width
    setUnderline({ left, width, visible: true })
  }

  useLayoutEffect(() => {
    recalcUnderline();
  }, [pathname, isDark])

  useEffect(() => {
    const onResize = () => recalcUnderline()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)
  const toggleMobileMenu = () => setMobileMenuOpen(!isMobileMenuOpen)
  const dropdownRef = useRef(null)
  const mobileMenuRef = useRef(null) // New ref for mobile menu

  // Close dropdown and mobile menu on navigation
  useEffect(() => {
    setOpenDropdown(null)
    // Only close mobile menu after a small delay to allow clicks to register
    const timer = setTimeout(() => {
      setMobileMenuOpen(false)
    }, 100)
    return () => clearTimeout(timer)
  }, [pathname])

  // Close dropdown when clicking outside (Desktop & Mobile safe)
  useEffect(() => {
    const handleClickOutside = (event) => {
      const isOutsideDesktop = dropdownRef.current && !dropdownRef.current.contains(event.target);
      const isOutsideMobile = mobileMenuRef.current && !mobileMenuRef.current.contains(event.target);

      // Only close if clicked outside BOTH desktop nav AND mobile menu
      if (isOutsideDesktop && isOutsideMobile) {
        setOpenDropdown(null)
      }
    }
    if (openDropdown !== null) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [openDropdown])

  const handleDropdownClick = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const handleNavigation = (href, children, index) => {
    if (children && children.length > 0) {
      handleDropdownClick(index);
    } else {
      router.push(href);
      setOpenDropdown(null)
    }
  };

  return (
    <header className={headerClass} data-scrolled={scrolled ? 'true' : 'false'}>
      {isUtilityBarVisible && !isMobile && (
        <div className="bg-teal-950 w-full transition-all duration-300">
          <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between text-xs text-gray-300 h-auto py-2 sm:py-0 min-h-[36px] tracking-wide">
            <div className="flex flex-wrap items-center gap-6 w-full sm:w-auto justify-center sm:justify-start mb-2 sm:mb-0">
              <Link href={`tel:${phone.replace(/\s+/g, '')}`} className={`${utilLink} flex items-center gap-1.5 font-medium`}>
                <span className="hidden sm:inline opacity-70">Phone:</span>{phone}
              </Link>
              <span className="hidden sm:inline w-px h-3 bg-gray-700"></span>
              <Link href={`mailto:${email}`} className={`${utilLink} truncate max-w-[180px] sm:max-w-none flex items-center gap-1.5 font-medium`}>
                <span className="hidden sm:inline opacity-70">Email:</span>{email}
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto justify-center sm:justify-end">
              <div className="flex items-center gap-4">
                {socials.map((social, i) => (
                  <Link key={i} href={social.href} aria-label={social.label} target="_blank" className="hover:text-white transition-transform hover:-translate-y-0.5">
                    {socialIcons[social.label]}
                  </Link>
                ))}
              </div>
              <button onClick={toggleUtilityBar} className={`ml-4 ${utilLink} hover:text-white`} aria-label="Close utility bar">
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-[padding] duration-300">
        <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
          <Link href="/" className="inline-flex items-center gap-2 p-1">
            <div className="h-4 md:h-8 w-4 md:w-8" />
            <Image src='/logo_c.png' alt='RIG' height={600} width={600} className="h-8 md:h-12 w-auto" fetchPriority="high" />
          </Link>

          <nav ref={navRef} className="hidden md:flex items-center gap-8 relative">
            <div ref={dropdownRef} className="flex items-center gap-8">
              {links.map((l, i) => (
                <div key={l.href} className="relative group">
                  <button
                    onClick={() => handleNavigation(l.href, l.children, i)}
                    className={`${linkBase} ${l.active ? active : ""} flex items-center gap-1`}
                  >
                    {l.label}
                    {l.children && (
                      <svg className="h-3 w-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.293l3.71-4.062a.75.75 0 111.08 1.04l-4.25 4.65a.75.75 0 01-1.08 0l-4.25-4.65a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                  {l.children && (
                    <div className={`absolute left-0 top-full mt-2 min-w-[220px] max-w-sm bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 transition-all duration-300 z-50 ${openDropdown === i ? "opacity-100 visible" : "invisible"}`}>
                      {l.children.map((child, j) => (
                        <Link
                          key={j}
                          href={child.href}
                          onClick={() => setOpenDropdown(null)}
                          className={`group block px-4 py-2 text-gray-700 hover:text-teal-600 hover:bg-teal-50 text-sm ${j === l.children.length - 1 ? "font-medium text-teal-600" : ""}`}
                        >
                          {child.label}
                          {j === l.children.length - 1 && (
                            <FaArrowRight className="w-3 h-3 inline-block ml-2 transition-all duration-200 group-hover:translate-x-1" />
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <span aria-hidden="true" className={`absolute -bottom-1 h-0.5 bg-teal-600 transition-all duration-300 ease-out ${underline.visible ? 'opacity-100' : 'opacity-0'}`} style={{ left: underline.left, width: underline.width }} />
          </nav>

          <div className="flex items-center gap-3">
            <Link href="#cta" className={ctaClass}>Get Quote</Link>
            <Link href="/check-warranty" className="hidden sm:inline-flex rounded-md border border-teal-600 px-4 py-2 text-sm font-medium text-teal-600 hover:bg-teal-50 transition">
              Check Warranty
            </Link>
            <button onClick={toggleMobileMenu} className={`md:hidden inline-flex items-center justify-center rounded-md p-2 ${isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'} transition`} aria-label="Toggle menu">
              <svg className={`h-5 w-5 text-teal-700`} viewBox="0 0 24 24" fill="none">
                {isMobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* 👇 MOBILE MENU - Clean Implementation */}
        {isMobileMenuOpen && (
          <div ref={mobileMenuRef} className="absolute top-12 left-0 w-full bg-white md:hidden flex flex-col gap-2 py-4 px-4 z-50 animate-fadeIn shadow-lg border-t border-gray-200">
            {links.map((l, i) => (
              <div key={`mobile-${i}`} className="flex flex-col">
                <div className="flex items-center justify-between">
                  {/* Main link - Only clickable if NO children */}
                  {l.children && l.children.length > 0 ? (
                    <span className={`${linkBase} ${l.active ? active : ""} flex-1 py-2 block`}>
                      {l.label}
                    </span>
                  ) : (
                    <Link
                      href={l.href}
                      className={`${linkBase} ${l.active ? active : ""} flex-1 py-2 block`}
                    >
                      {l.label}
                    </Link>
                  )}

                  {/* Chevron for dropdown toggle ONLY */}
                  {l.children && l.children.length > 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        setOpenDropdown(openDropdown === i ? null : i);
                      }}
                      className="p-2 hover:bg-gray-100 rounded transition-colors"
                      aria-label={`Toggle ${l.label} submenu`}
                    >
                      <FaChevronRight
                        className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${openDropdown === i ? 'rotate-90' : ''}`}
                      />
                    </button>
                  )}
                </div>

                {/* Dropdown children */}
                {l.children && l.children.length > 0 && openDropdown === i && (
                  <div className="pl-6 flex flex-col gap-1 mt-1 py-2 bg-gray-50 rounded">
                    {l.children.map((child, j) => (
                      <Link
                        key={`child-${i}-${j}`}
                        href={child.href}
                        className="text-gray-600 hover:text-teal-600 py-2 text-sm transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* CTA Buttons */}
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-200">
              {cta.map((ctaItem, i) => (
                <Link
                  key={`cta-${i}`}
                  href={ctaItem.href}
                  className="rounded-md bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700 text-center transition-colors"
                >
                  {ctaItem.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
