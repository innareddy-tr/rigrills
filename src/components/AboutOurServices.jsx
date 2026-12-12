'use client'
import React from 'react'

const AboutOurServices = () => {
    return (
        <section className="py-16 lg:py-20 bg-gradient-to-br from-violet-50 via-white to-violet-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
                        Why Our Solutions Matter
                    </h2>
                    <p className="mt-4 text-base text-zinc-600 max-w-2xl mx-auto">
                        Modern balcony protection combining safety, hygiene, and aesthetics
                    </p>
                </div>

                {/* Core Features Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-violet-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex-shrink-0 w-2 h-2 bg-violet-500 rounded-full"></div>
                        <p className="text-zinc-700 font-medium">Functional & long-lasting</p>
                    </div>
                    <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-violet-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex-shrink-0 w-2 h-2 bg-violet-500 rounded-full"></div>
                        <p className="text-zinc-700 font-medium">Visually appealing</p>
                    </div>
                    <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-violet-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex-shrink-0 w-2 h-2 bg-violet-500 rounded-full"></div>
                        <p className="text-zinc-700 font-medium">Customized solutions</p>
                    </div>
                    <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-violet-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex-shrink-0 w-2 h-2 bg-violet-500 rounded-full"></div>
                        <p className="text-zinc-700 font-medium">Professional installation</p>
                    </div>
                    <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-violet-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex-shrink-0 w-2 h-2 bg-violet-500 rounded-full"></div>
                        <p className="text-zinc-700 font-medium">Weather-resistant materials</p>
                    </div>
                    <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-violet-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex-shrink-0 w-2 h-2 bg-violet-500 rounded-full"></div>
                        <p className="text-zinc-700 font-medium">Site-specific planning</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutOurServices
