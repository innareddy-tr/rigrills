"use client";
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaFacebookF, FaInstagram, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch("/api/service/");
        const data = await res.json();
        if (data.success) {
          setServices(data.data || []);
        }
      } catch (err) {
        console.error("Failed to fetch services for footer", err);
      }
    };
    fetchServices();
  }, []);

  return (
    <footer className="bg-teal-950 text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-sky-500 to-teal-500"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-sm">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Col 1: Brand */}
          <div>
            <Link href="/" className="bg-white/90 backdrop-blur-sm rounded-lg max-h-14 flex justify-center items-center w-fit px-3 py-1 mb-6">
              <Image
                src="/logo_c.png"
                alt="Reddy Anti Bird Solutions"
                width={120}
                height={120}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6 pr-4">
              Your trusted partner for professional bird control and safety solutions. Experts in anti-bird nets, invisible grills, and protecting residential & commercial spaces.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com/ReddyAntibirdSolutions" target="_blank" rel="noopener noreferrer" className="bg-teal-900 p-2.5 rounded-full hover:bg-teal-600 hover:text-white transition-all duration-300 text-teal-400">
                <FaFacebookF className="h-4 w-4" />
              </a>
              <a href="https://www.instagram.com/reddy_antibird_solutions/" target="_blank" rel="noopener noreferrer" className="bg-teal-900 p-2.5 rounded-full hover:bg-teal-600 hover:text-white transition-all duration-300 text-teal-400">
                <FaInstagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Company */}
          <div>
            <h5 className="text-base font-bold text-teal-500 mb-6 uppercase tracking-wider">Company</h5>
            <ul className="space-y-3 text-gray-400">
              <li><Link href="/" className="hover:text-white transition-colors duration-200 block w-fit">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors duration-200 block w-fit">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors duration-200 block w-fit">All Services</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors duration-200 block w-fit">Our Projects</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors duration-200 block w-fit">Latest Blogs</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors duration-200 block w-fit">Contact Us</Link></li>
            </ul>
          </div>

          {/* Col 3: Popular Services (New) */}
          <div>
            <h5 className="text-base font-bold text-teal-500 mb-6 uppercase tracking-wider">Popular Services</h5>
            <ul className="space-y-3 text-gray-400">
              {services.length > 0 ? (
                services.slice(0, 5).map((service) => (
                  <li key={service.id}>
                    <Link href={`/services/${service.slug}`} className="hover:text-white transition-colors duration-200 block w-fit">
                      {service.title}
                    </Link>
                  </li>
                ))
              ) : (
                <>
                  <li><Link href="/services/anti-bird-nets" className="hover:text-white transition-colors duration-200 block w-fit">Anti Bird Nets</Link></li>
                  <li><Link href="/services/invisible-grills" className="hover:text-white transition-colors duration-200 block w-fit">Invisible Grills</Link></li>
                  <li><Link href="/services/pigeon-safety-nets" className="hover:text-white transition-colors duration-200 block w-fit">Pigeon Safety Nets</Link></li>
                </>
              )}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h5 className="text-base font-bold text-teal-500 mb-6 uppercase tracking-wider">Get in touch</h5>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <FaEnvelope className="h-4 w-4 text-teal-600 mt-1 shrink-0" />
                <a href="mailto:reddyantibirdsolutions@gmai.com" className="hover:text-white transition-colors truncate">
                  reddyantibirdsolutions@gmai.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="h-4 w-4 text-teal-600 mt-1 shrink-0" />
                <a href="tel:+919676282296" className="hover:text-white transition-colors">
                  +91 9676282296
                </a>
              </li>
              {/* Optional Address Placeholder
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="h-4 w-4 text-teal-600 mt-1 shrink-0" />
                <span className="leading-snug">
                  Hyderabad, Telangana, India
                </span>
              </li> 
              */}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-teal-900 text-gray-500 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Reddy Anti Bird Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-teal-400 transition-colors">Privacy Policy</Link>
            <Link href="/" className="hover:text-teal-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
