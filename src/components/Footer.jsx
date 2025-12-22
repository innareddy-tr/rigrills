import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const Footer = () => {
  return (
    <footer className="bg-teal-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="bg-white backdrop-blur-sm rounded-lg max-h-14 flex justify-center items-center w-fit p-1">
                <Image
                  src="/logo_c.png"
                  alt="Reddy Anti Bird Solutions"
                  width={120}
                  height={120}
                  className="h-12 w-auto object-contain"
                  priority
                />

            </Link>
            <p className="mt-3 text-sm text-teal-300 capitalize">
              Premium invisible grill solutions for modern homes and high-rises.
            </p>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-teal-300">Company</h5>
            <ul className="mt-3 space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-teal-400">Home</Link></li>
              <li><Link href="/about" className="hover:text-teal-400">About</Link></li>
              <li><Link href="/services" className="hover:text-teal-400">Services</Link></li>
              <li><Link href="/projects" className="hover:text-teal-400">Projects</Link></li>
              <li><Link href="/contact" className="hover:text-teal-400">Contact</Link></li>
            </ul>
          </div>

          

          <div>
            <h5 className="text-sm font-semibold text-teal-300">Get in touch</h5>
            <p className="mt-3 text-sm text-gray-400">reddyantibirdsolutions@gmai.com </p>
            <p className="text-sm text-gray-400">+91 9676282296</p>
          </div>
        </div>

        <div className="mt-8 border-t border-teal-600 pt-6 text-xs text-gray-500 flex items-center justify-between">
          <p>© {new Date().getFullYear()} InvisibleGrills. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-teal-400">Privacy</Link>
            <Link href="/" className="hover:text-teal-400">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
