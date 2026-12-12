'use client'
import React from 'react'
import { FiMapPin, FiHome, FiTrendingUp } from 'react-icons/fi'

const AreasWeServe = () => {
    return (
        <section className="py-16 lg:py-20 bg-gradient-to-br from-zinc-50 via-violet-50/30 to-violet-50/30">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
                        Service Coverage
                    </h2>
                    <p className="mt-4 text-base text-zinc-600 max-w-2xl mx-auto">
                        Professional installations across residential and commercial properties
                    </p>
                </div>

                {/* Service Coverage */}
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white rounded-2xl p-8 border border-violet-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="flex flex-col items-center text-center">
                            <div className="p-4 bg-violet-100 rounded-2xl mb-4">
                                <FiHome className="w-8 h-8 text-violet-600" />
                            </div>
                            <h3 className="text-xl font-bold text-violet-800 mb-2">Residential</h3>
                            <p className="text-zinc-600 text-sm">
                                Apartments, villas, gated communities
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-8 border border-violet-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="flex flex-col items-center text-center">
                            <div className="p-4 bg-violet-100 rounded-2xl mb-4">
                                <FiTrendingUp className="w-8 h-8 text-violet-600" />
                            </div>
                            <h3 className="text-xl font-bold text-violet-800 mb-2">Commercial</h3>
                            <p className="text-zinc-600 text-sm">
                                Office buildings, hotels, hospitals
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-8 border border-violet-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="flex flex-col items-center text-center">
                            <div className="p-4 bg-violet-100 rounded-2xl mb-4">
                                <FiMapPin className="w-8 h-8 text-violet-600" />
                            </div>
                            <h3 className="text-xl font-bold text-violet-800 mb-2">Wide Coverage</h3>
                            <p className="text-zinc-600 text-sm">
                                Serving multiple locations professionally
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AreasWeServe
