import { getProduct, getProducts } from '@/lib/api';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import AffiliateButton from '@/components/AffiliateButton';
import TrustBox from '@/components/TrustBox';
import FAQSection from '@/components/FAQSection';
import StructureData, { generateRichProductSchema } from '@/components/StructureData';
import Link from 'next/link';
import { Product } from '@/types';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
    const params = await props.params;
    const product = await getProduct(params.slug).catch(() => null);

    if (!product) {
        return {
            title: 'Product Not Found',
        };
    }

    return {
        title: `${product.name} Review 2025: Fees, Pros, Cons & Safety`,
        description: product.description_short,
    };
}

export default async function ProductPage(props: PageProps) {
    const params = await props.params;
    const product = await getProduct(params.slug).catch(() => null);

    if (!product) {
        notFound();
    }

    // Generate JSON-LD Schema
    const schemaData = generateRichProductSchema(product);

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <StructureData data={schemaData} />

            <article className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
                {/* 1. SEO Optimized H1 */}
                <header className="bg-blue-600 p-8 md:p-12 text-center text-white">
                    <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
                        {product.name} Review 2025: Fees, Pros, Cons & Safety
                    </h1>
                    <div className="flex justify-center items-center gap-2 text-blue-100 font-medium">
                        <span>Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                        <span>•</span>
                        <span>By AffiliateBrand Team</span>
                    </div>
                </header>

                <div className="p-8 md:p-12">
                    {/* 2. Intro Paragraph (Commercial Intent) */}
                    <div className="prose dark:prose-invert max-w-none text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                        <p>{product.description_short}</p>
                        <p className="mt-4">
                            In this comprehensive review, we'll analyze {product.name}'s features, fees, safety, and why it might be the right choice for you.
                        </p>
                    </div>

                    {/* 3. Trust & Snapshot Box */}
                    <TrustBox product={product} />

                    {/* 4. Pros and Cons */}
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-xl border border-green-100 dark:border-green-900">
                            <h3 className="text-xl font-bold text-green-700 dark:text-green-400 mb-4 flex items-center">
                                <span className="mr-2">👍</span> Pros
                            </h3>
                            <ul className="space-y-3">
                                {product.pros.map((pro, idx) => (
                                    <li key={idx} className="flex items-start text-gray-700 dark:text-gray-300">
                                        <span className="text-green-500 font-bold mr-2">✓</span>
                                        {pro}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl border border-red-100 dark:border-red-900">
                            <h3 className="text-xl font-bold text-red-700 dark:text-red-400 mb-4 flex items-center">
                                <span className="mr-2">👎</span> Cons
                            </h3>
                            <ul className="space-y-3">
                                {product.cons.map((con, idx) => (
                                    <li key={idx} className="flex items-start text-gray-700 dark:text-gray-300">
                                        <span className="text-red-500 font-bold mr-2">✕</span>
                                        {con}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* 5. Features Breakdown */}
                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Key Features & Analysis</h2>
                        <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
                            <p>{product.description_long}</p>

                            <div className="grid sm:grid-cols-2 gap-6 mt-8 not-prose">
                                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">🌍 Global Reach</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">Available in {product.country_available}.</p>
                                </div>
                                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">🔒 Security</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">{product.regulation || "Industry standard security measures."}</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 6. Comparison Context */}
                    {product.competitors && product.competitors.length > 0 && (
                        <section className="mb-12 bg-blue-50 dark:bg-blue-900/20 p-8 rounded-xl">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">How does {product.name} compare?</h2>
                            <p className="text-gray-700 dark:text-gray-300 mb-4">
                                Depending on your needs, you might also consider alternatives.
                                {product.competitors.map((comp, i) => (
                                    <span key={comp.slug}>
                                        {i > 0 && ", "}
                                        Check out our <Link href={`/product/${comp.slug}`} className="text-blue-600 hover:underline font-medium">{comp.name} review</Link>
                                    </span>
                                ))}.
                            </p>
                        </section>
                    )}

                    {/* 7. CTA Section */}
                    <div className="my-12 p-8 bg-gray-900 rounded-2xl text-center shadow-2xl transform hover:scale-[1.01] transition-transform">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to start with {product.name}?</h2>
                        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                            Join millions of users today. Sign up securely through our official partner link.
                        </p>
                        <AffiliateButton
                            productId={product.id}
                            affiliateUrl={product.affiliate_url}
                            sourcePage="product_review_mid"
                            label={`Visit ${product.name} Website`}
                            className="bg-blue-600 hover:bg-blue-500 text-white text-xl py-4 px-12 rounded-full shadow-lg hover:shadow-xl transition-all"
                        />
                        <p className="text-xs text-gray-500 mt-4">{product.risk_disclaimer}</p>
                    </div>

                    {/* 8. FAQ Section */}
                    <FAQSection faqs={product.faqs} productName={product.name} />

                    {/* 9. Final Verdict */}
                    <section className="border-t border-gray-200 dark:border-gray-700 pt-12">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Final Verdict</h2>
                        <div className="bg-yellow-50 dark:bg-yellow-900/10 p-6 rounded-lg border-l-4 border-yellow-400">
                            <p className="text-lg text-gray-800 dark:text-gray-200 italic font-medium">
                                " {product.best_for ? `${product.name} is our top recommendation for ${product.best_for.toLowerCase()}.` : `${product.name} is a solid choice.`}
                                With a rating of {product.rating}/5, it stands out for its reliability and features. "
                            </p>
                        </div>
                        <div className="mt-8 text-center">
                            <AffiliateButton
                                productId={product.id}
                                affiliateUrl={product.affiliate_url}
                                sourcePage="product_review_bottom"
                                label={`Get Started with ${product.name}`}
                                className="w-full md:w-auto text-lg px-8 py-4"
                            />
                        </div>
                    </section>
                </div>
            </article>
        </main>
    );
}
