import { ComparisonRow } from '@/lib/comparisonData';
import AffiliateButton from './AffiliateButton';

interface ComparisonTableProps {
    data: ComparisonRow[];
}

export default function ComparisonTable({ data }: ComparisonTableProps) {
    if (!data || data.length === 0) return null;

    return (
        <div className="overflow-x-auto shadow-md sm:rounded-lg my-8 border border-gray-200 dark:border-gray-700">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm">
                <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                        <th scope="col" className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white uppercase tracking-wider min-w-[200px]">Platform</th>
                        <th scope="col" className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white uppercase tracking-wider min-w-[150px]">Type</th>
                        <th scope="col" className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white uppercase tracking-wider min-w-[150px]">Fees</th>
                        <th scope="col" className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white uppercase tracking-wider min-w-[150px]">Rates/Spreads</th>
                        <th scope="col" className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white uppercase tracking-wider min-w-[150px]">Speed</th>
                        <th scope="col" className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white uppercase tracking-wider min-w-[150px]">Countries</th>
                        <th scope="col" className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white uppercase tracking-wider min-w-[150px]">Regulation</th>
                        <th scope="col" className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white uppercase tracking-wider min-w-[150px]">Ease of Use</th>
                        <th scope="col" className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white uppercase tracking-wider min-w-[200px]">Best For</th>
                        <th scope="col" className="px-6 py-3 text-center font-bold text-gray-900 dark:text-white uppercase tracking-wider min-w-[150px] sticky right-0 bg-gray-50 dark:bg-gray-800 z-10">Action</th>
                    </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                    {data.map((row) => (
                        <tr key={row.platform} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap font-bold text-gray-900 dark:text-white">
                                {row.platform}
                            </td>
                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{row.type}</td>
                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{row.fees}</td>
                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{row.rates}</td>
                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{row.speed}</td>
                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{row.countries}</td>
                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{row.regulation}</td>
                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{row.ease}</td>
                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{row.bestFor}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-center sticky right-0 bg-white dark:bg-gray-900 z-10 shadow-[-5px_0_5px_-5px_rgba(0,0,0,0.1)]">
                                <AffiliateButton
                                    productId={999} // Using dummy ID as this comes from static data, logic still works for tracking fallback
                                    affiliateUrl={row.affiliateUrl}
                                    sourcePage={`comparison_table_${row.slug}`}
                                    label={`Visit ${row.platform}`}
                                    className="text-xs px-3 py-2 whitespace-nowrap"
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
