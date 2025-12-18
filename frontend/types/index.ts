export interface Product {
    id: number;
    name: string;
    slug: string;
    category: string;
    subcategory?: string;
    description_short: string;
    description_long: string;
    pros: string[];
    cons: string[];
    features: Record<string, any>;
    rating: number;
    affiliate_url: string;
    program_name: string;
    country_available: string;
    risk_disclaimer: string;
    founded_year?: number;
    regulation?: string;
    best_for?: string;
    faqs?: { question: string; answer: string }[];
    competitors?: { name: string; slug: string }[];
    created_at?: string;
    updated_at?: string;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    parent_id?: number;
}

export interface Comparison {
    id: number;
    title: string;
    slug: string;
    products_ids: number[];
    comparison_table: Record<string, any>;
    verdict: string;
}

export interface Article {
    id: number;
    title: string;
    slug: string;
    content: string;
    article_type: string;
    seo_title: string;
    seo_description: string;
    author: string;
    created_at?: string;
}
