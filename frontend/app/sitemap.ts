import { MetadataRoute } from 'next';
import { getProducts, getCategories, getArticle } from '@/lib/api';

const BASE_URL = 'https://your-domain.com'; // Replace with env var in production

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const products = await getProducts().catch(() => []);

    // Static routes
    const routes = [
        '',
        '/about',
        '/privacy-policy',
        '/terms-of-service',
        '/disclaimer',
        '/contact',
    ].map((route) => ({
        url: `${BASE_URL}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    // Dynamic Product routes
    const productRoutes = products.map((product) => ({
        url: `${BASE_URL}/product/${product.slug}`,
        lastModified: new Date(product.updated_at || new Date()),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }));

    // Additional dynamic routes can be added here (categories, comparisons, etc)

    return [...routes, ...productRoutes];
}
