import prisma from '@/lib/prisma';

export default async function sitemap() {
    const baseUrl = 'https://www.reddyantibirdsolutions.com';
    // Fetch all services
    const services = await prisma.service.findMany({
        where: { show: true },
        select: { slug: true, updatedAt: true },
    });

    // Fetch all sub-services
    const subServices = await prisma.subService.findMany({
        where: { show: true },
        select: { slug: true, updatedAt: true },
    });

    // Fetch all projects
    const projects = await prisma.project.findMany({
        where: { show: true },
        select: { slug: true, updatedAt: true },
    });

    // Fetch all blogs
    const blogs = await prisma.blog.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
    });

    // Static pages
    const staticPages = [
        {
            url: `${baseUrl}/`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/services`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/projects`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/get-started`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/check-warranty`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.5,
        },
    ];

    // Service pages
    const servicePages = services.map((service) => ({
        url: `${baseUrl}/services/${service.slug}`,
        lastModified: service.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.9,
    }));

    // Sub-service pages
    const subServicePages = subServices.map((subService) => ({
        url: `${baseUrl}/services/${subService.slug}`,
        lastModified: subService.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.8,
    }));

    // Project pages
    const projectPages = projects.map((project) => ({
        url: `${baseUrl}/projects/${project.slug}`,
        lastModified: project.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.7,
    }));

    // Blog pages
    const blogPages = blogs.map((blog) => ({
        url: `${baseUrl}/blog/${blog.slug}`,
        lastModified: blog.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.6,
    }));

    return [
        ...staticPages,
        ...servicePages,
        ...subServicePages,
        ...projectPages,
        ...blogPages,
    ];
}
