import { ComparisonRow } from '@/lib/comparisonData';
import AffiliateButton from './AffiliateButton';

interface FeaturedPlatformProps {
    data: ComparisonRow;
}

export default function FeaturedPlatform({ data }: FeaturedPlatformProps) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-blue-100 dark:border-blue-900 my-12 max-w-4xl mx-auto">
            <div className="bg-blue-600 p-2 text-center text-white font-bold uppercase tracking-widest text-sm">
                Top Pick
            </div>
            <div className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0 text-center md:text-left">
                    <div className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
                        {data.platform}
                    </div>
                    <div className="text-lg text-blue-600 dark:text-blue-400 font-medium mb-4">
                        {data.type}
                    </div>
                    <AffiliateButton
                        productId={999}
                        affiliateUrl={data.affiliateUrl}
                        sourcePage={`featured_${data.slug}`}
                        label={`Visit ${data.platform}`}
                        className="w-full md:w-auto px-8 py-3 text-lg shadow-lg"
                    />
                </div>

                <div className="flex-grow border-t md:border-t-0 md:border-l border-gray-100 dark:border-gray-700 pt-8 md:pt-0 md:pl-8 w-full">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Why we recommend it</h3>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                            <span className="text-green-500 font-bold text-xl">✓</span>
                            <div>
                                <span className="font-semibold block text-gray-900 dark:text-white">Fees</span>
                                <span className="text-gray-600 dark:text-gray-300 text-sm">{data.fees}</span>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-green-500 font-bold text-xl">✓</span>
                            <div>
                                <span className="font-semibold block text-gray-900 dark:text-white">Exchange Rates</span>
                                <span className="text-gray-600 dark:text-gray-300 text-sm">{data.rates}</span>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-green-500 font-bold text-xl">✓</span>
                            <div>
                                <span className="font-semibold block text-gray-900 dark:text-white">Global Trust</span>
                                <span className="text-gray-600 dark:text-gray-300 text-sm">{data.regulation} ({data.countries})</span>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-green-500 font-bold text-xl">✓</span>
                            <div>
                                <span className="font-semibold block text-gray-900 dark:text-white">Best For</span>
                                <span className="text-gray-600 dark:text-gray-300 text-sm">{data.bestFor}</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
