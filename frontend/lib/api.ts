import { Product, Category, Comparison, Article } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ||
    (process.env.NODE_ENV === 'production' ? 'https://paginaafiliados.onrender.com' : 'http://localhost:8000');

export async function getProducts(): Promise<Product[]> {
    const res = await fetch(`${API_BASE_URL}/products`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
}

export async function getProduct(slug: string): Promise<Product> {
    const res = await fetch(`${API_BASE_URL}/products/${slug}`, { cache: 'no-store' });
    if (!res.ok) return Promise.reject('Product not found');
    return res.json();
}

export async function getCategories(): Promise<Category[]> {
    const res = await fetch(`${API_BASE_URL}/categories`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
}

export async function getComparison(slug: string): Promise<Comparison> {
    const res = await fetch(`${API_BASE_URL}/comparisons/${slug}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch comparison');
    return res.json();
}

export async function getArticle(slug: string): Promise<Article> {
    const res = await fetch(`${API_BASE_URL}/articles/${slug}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch article');
    return res.json();
}

export async function trackClick(productId: number, sourcePage: string, country: string = 'Unknown'): Promise<{ target_url: string }> {
    const userAgent = navigator.userAgent;
    const referrer = document.referrer;

    // Simple anonymization of IP handled on backend or skipped here as client IP is implicit in request
    // We send context data

    const res = await fetch(`${API_BASE_URL}/log-visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            product_id: productId,
            source_page: sourcePage,
            country,
            user_agent: userAgent,
            referrer: referrer
        }),
    });
    if (!res.ok) throw new Error('Tracking failed');
    return res.json();
}
