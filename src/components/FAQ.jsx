'use client'
import React, { useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'

const faqs = [
    {
        question: "Are anti bird nets safe and durable?",
        answer: "Yes, our anti bird nets are made from high-quality, UV-protected, weather-resistant materials designed for long-term use."
    },
    {
        question: "Are invisible grills safe for children and pets?",
        answer: "Yes, invisible grills use high-tensile stainless steel cables that are strong and securely installed to prevent falls."
    },
    {
        question: "Do balcony safety nets block airflow or sunlight?",
        answer: "No, our safety nets are designed to allow proper ventilation and natural light while ensuring safety."
    },
    {
        question: "Can ceiling cloth hangers be installed in all apartments?",
        answer: "Yes, they can be installed in most balconies after a site inspection to ensure proper structural compatibility."
    }
]

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null)

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index)
    }

    return (
        <section className="py-16 lg:py-20 bg-white">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-teal-700">
                        Frequently Asked Questions
                    </h2>
                </div>

                {/* FAQ Items */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                            >
                                <h3 className="text-base font-semibold text-teal-800 pr-4">
                                    {faq.question}
                                </h3>
                                <div className="flex-shrink-0">
                                    {openIndex === index ? (
                                        <FiChevronUp className="w-5 h-5 text-teal-600" />
                                    ) : (
                                        <FiChevronDown className="w-5 h-5 text-teal-600" />
                                    )}
                                </div>
                            </button>

                            {openIndex === index && (
                                <div className="px-6 pb-4 pt-2 bg-teal-50/30">
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FAQ
