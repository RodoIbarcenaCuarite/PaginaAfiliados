import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <span className="text-2xl font-bold text-white mb-4 block">AffiliateBrand</span>
                        <p className="text-sm text-gray-400">
                            Empowering financial decisions with transparent comparisons and expert guides.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Compare</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/category/crypto-exchange" className="hover:text-white transition-colors">Crypto Exchanges</Link></li>
                            <li><Link href="/category/trading-platform" className="hover:text-white transition-colors">Trading Platforms</Link></li>
                            <li><Link href="/category/money-transfer" className="hover:text-white transition-colors">Money Transfers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                            <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-xs text-center text-gray-500">
                    <p className="mb-2">
                        <strong>Disclaimer:</strong> We may earn a commission when you click on affiliate links at no additional cost to you.
                        We do not offer financial advice. All information published on this website is for educational and informational purposes only.
                    </p>
                    <p>&copy; {currentYear} AffiliateBrand. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
