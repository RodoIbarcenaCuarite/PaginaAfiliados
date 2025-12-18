import { getCategories, getProducts } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import { notFound } from 'next/navigation';
import ComparisonTable from '@/components/ComparisonTable';
import FeaturedPlatform from '@/components/FeaturedPlatform';
import { COMPARISON_DATA } from '@/lib/comparisonData';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: PageProps) {
    const params = await props.params;
    const categories = await getCategories().catch(() => []);
    const category = categories.find((c) => c.slug === params.slug);

    if (!category) {
        return { title: 'Category Not Found' };
    }

    return {
        title: `${category.name} Reviews and Comparisons 2025 | AffiliateBrand`,
        description: `Compare the best ${category.name} services. Unbiased reviews, fees, and feature comparisons.`,
    };
}

export default async function CategoryPage(props: PageProps) {
    const params = await props.params;

    // Fetch data parallelly
    const [categories, products] = await Promise.all([
        getCategories().catch(() => []),
        getProducts().catch(() => [])
    ]);

    const category = categories.find((c) => c.slug === params.slug);

    if (!category) {
        notFound();
    }

    // Get comparison data if available
    const comparisonRows = COMPARISON_DATA[params.slug] || [];

    // Get slugs that are in the comparison table for this category
    const comparisonSlugs = comparisonRows.map(row => row.slug);

    // Filter products for this category:
    // Rule: Show if matches category OR if it's in the comparison table
    const categoryProducts = products.filter((p) =>
        p.category === category.name || comparisonSlugs.includes(p.slug)
    );

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12 text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6">
                        Best {category.name}s
                    </h1>

                    {/* SEO Text Block 4 */}
                    <div className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300 mb-8">
                        <p className="mb-4">
                            We compare financial platforms based on key factors such as fees, exchange rates, speed, regulation, ease of use, and overall value.
                        </p>
                        <p>
                            Our comparisons are designed to help users choose the platform that best fits their needs. We may earn commissions through affiliate links, at no extra cost to you.
                        </p>
                    </div>
                </div>

                {/* Conditional Rendering: Comparison Table OR Featured Platform */}
                {comparisonRows.length >= 2 && (
                    <div className="mb-16">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                            {category.name} Comparison Table
                        </h2>
                        <ComparisonTable data={comparisonRows} />

                        {/* Disclaimer Block 5 */}
                        <p className="text-xs text-center text-gray-500 mt-4 max-w-4xl mx-auto italic">
                            Disclaimer: The information provided is for comparison and educational purposes only and does not constitute financial advice. Fees, features, and availability may vary by country and are subject to change. Always verify details on the official provider’s website.
                        </p>
                    </div>
                )}

                {comparisonRows.length === 1 && (
                    <div className="mb-16">
                        <FeaturedPlatform data={comparisonRows[0]} />
                        <p className="text-xs text-center text-gray-500 mt-4 max-w-4xl mx-auto italic">
                            Disclaimer: The information provided is for comparison and educational purposes only and does not constitute financial advice. Fees, features, and availability may vary by country and are subject to change. Always verify details on the official provider’s website.
                        </p>
                    </div>
                )}

                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">All {category.name} Reviews</h2>

                {categoryProducts.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500">No products found in this category yet.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categoryProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
