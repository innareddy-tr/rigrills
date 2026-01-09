import React from 'react'
import Image from "next/image";
import CollapsibleFeatures from './CollapsibleFeatures';

const AboutUs = () => {
  return (
    <section id="benefits" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:items-center">
          <div>
            <h2 className="text-3xl text-teal-700 sm:text-4xl font-semibold tracking-tight">About Us</h2>
            <p className="mt-4 text-base leading-relaxed text-gray-700">
              <span className="font-semibold text-teal-700">Reddy Anti Bird Solutions</span> specializes in modern balcony safety and bird control for residential and commercial properties. With expertise in anti-bird nets, safety nets, invisible grills, and ceiling hangers, we deliver <span className="font-semibold text-teal-700">durable, professional solutions</span> backed by quality materials, expert installation, and reliable customer support.
            </p>

            <CollapsibleFeatures />
          </div>


          <div className="relative w-full group p-[1rem] ">
            {/* Main base image */}
            <Image
              src="https://images.reddyantibirdsolutions.com/images/aboutpage/s1.png"
              alt="Invisible Grill Main"
              width={500}
              height={300}
              fetchPriority="high"
              className="w-full aspect-[4/3] rounded-2xl border border-gray-200 shadow-2xl shadow-teal-100/40 object-cover transition-transform duration-500 "
            />

            {/* Overlay image — smaller and neat */}
            <div className="absolute -top-2 -left-2 md:-top-12 md:-left-12 w-2/6 sm:w-1/4 lg:w-1/3 rounded-xl overflow-hidden border-4 border-white transition-transform duration-500">
              <Image
                src="https://images.reddyantibirdsolutions.com/images/aboutpage/s2.png"
                alt="Close-up Invisible Grill Detail"
                width={500}
                height={400}
                className="aspect-[4/5] w-full h-full object-cover"
              />
            </div>
          </div>


        </div>
      </div>
    </section>
  )
}

export default AboutUs
