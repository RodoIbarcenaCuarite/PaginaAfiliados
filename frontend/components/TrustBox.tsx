import { Product } from '@/types';

interface TrustBoxProps {
    product: Product;
}

export default function TrustBox({ product }: TrustBoxProps) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 my-8">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 border-b pb-2 dark:border-gray-700">
                At a Glance
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                    <span className="block text-gray-500 dark:text-gray-400">Rating</span>
                    <div className="flex items-center">
                        <span className="font-bold text-yellow-500 text-lg mr-1">★</span>
                        <span className="font-bold text-gray-900 dark:text-white">{product.rating}/5</span>
                    </div>
                </div>
                <div>
                    <span className="block text-gray-500 dark:text-gray-400">Founded</span>
                    <span className="font-bold text-gray-900 dark:text-white">{product.founded_year || 'N/A'}</span>
                </div>
                <div className="col-span-2">
                    <span className="block text-gray-500 dark:text-gray-400">Best For</span>
                    <span className="font-bold text-gray-900 dark:text-white">{product.best_for || 'General Use'}</span>
                </div>
                <div className="col-span-2">
                    <span className="block text-gray-500 dark:text-gray-400">Regulation</span>
                    <span className="font-medium text-gray-900 dark:text-white text-xs">{product.regulation || 'Check official site'}</span>
                </div>
            </div>
        </div>
    );
}
