import Link from 'next/link';

export default function HeroSection() {
    return (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto text-center">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
                    Find the Best Financial Tools
                </h1>
                <p className="max-w-2xl mx-auto text-xl text-blue-100 mb-10">
                    Compare the top crypto exchanges, trading platforms, and money transfer services. Unbiased reviews and real-time comparisons.
                </p>
                <div className="flex justify-center gap-4">
                    <Link href="/category/crypto-exchange" className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors">
                        Compare Crypto
                    </Link>
                    <Link href="/category/trading-platform" className="px-8 py-3 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition-colors border border-blue-500">
                        Trading Platforms
                    </Link>
                </div>
            </div>
        </div>
    );
}
