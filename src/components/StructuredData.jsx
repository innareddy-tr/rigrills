'use client'

export default function StructuredData() {
    const baseUrl = 'https://www.reddyantibirdsolutions.com'; // Replace with your actual domain

    const organizationSchema = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'Reddy Anti Bird Solutions',
        description: 'Professional anti-bird nets, balcony safety nets, invisible grills, and ceiling cloth hangers for homes and buildings.',
        url: baseUrl,
        logo: `${baseUrl}/logo_c.png`,
        image: `${baseUrl}/logo_c.png`,
        telephone: '+91-8660000000',
        email: 'info@reddyantibirdsolutions.com',
        openingHoursSpecification: [
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '09:00',
                closes: '18:00',
            },
        ],
        priceRange: '$$',
        areaServed: {
            '@type': 'City',
            name: 'Hyderabad, Chennai, Bangaluru, Mumbai', // Add cities you serve
        },
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Balcony Safety Solutions',
            itemListElement: [
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'Anti Bird Nets',
                        description: 'UV-protected, weather-resistant anti-bird nets for balconies and windows',
                    },
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'Balcony Safety Nets',
                        description: 'Child and pet safety nets for balconies',
                    },
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'Invisible Grills',
                        description: 'Modern invisible grills with high-tensile stainless steel cables',
                    },
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'Ceiling Cloth Hangers',
                        description: 'Space-saving ceiling cloth hangers for apartments',
                    },
                },
            ],
        },
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: baseUrl,
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
        </>
    );
}
