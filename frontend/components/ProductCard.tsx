import Link from 'next/link';
import { Product } from '@/types';
import AffiliateButton from './AffiliateButton';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-gray-800 dark:border-gray-700">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{product.name}</h3>
                    <span className="inline-block mt-1 px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded dark:bg-gray-700 dark:text-gray-300">
                        {product.category}
                    </span>
                </div>
                <div className="flex items-center bg-yellow-100 px-2 py-1 rounded text-yellow-800 font-bold">
                    ★ {product.rating}
                </div>
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                {product.description_short}
            </p>

            <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Key Features:</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
                    {product.pros.slice(0, 2).map((pro, i) => (
                        <li key={i}>{pro}</li>
                    ))}
                </ul>
            </div>

            <div className="flex flex-col gap-2 mt-auto">
                <AffiliateButton
                    productId={product.id}
                    affiliateUrl={product.affiliate_url}
                    sourcePage="card"
                    className="w-full text-center py-2"
                />
                <Link
                    href={`/product/${product.slug}`}
                    className="text-center text-sm text-blue-600 hover:underline dark:text-blue-400"
                >
                    Read full review
                </Link>
            </div>
        </div>
    );
}
