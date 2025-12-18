export interface ComparisonRow {
    platform: string;
    logo: string; // We'll use text for now if no logo URL available, or placeholder
    type: string;
    fees: string;
    rates: string;
    speed: string;
    countries: string;
    regulation: string;
    ease: string;
    bestFor: string;
    affiliateUrl: string;
    slug: string; // To match with product
}

export const COMPARISON_DATA: Record<string, ComparisonRow[]> = {
    'crypto-exchange': [
        {
            platform: 'Coinbase',
            logo: '/logos/coinbase.png', // Placeholder
            type: 'Cryptocurrency Exchange',
            fees: 'Medium (trading and transaction fees apply)',
            rates: 'Market-based with spread',
            speed: 'Instant to 1 business day',
            countries: '100+ countries',
            regulation: 'Regulated, strong security standards',
            ease: 'Very easy (beginner-friendly)',
            bestFor: 'Beginners buying and selling crypto safely',
            affiliateUrl: 'https://coinbase.com/join/placeholder', // Should match DB or use generic
            slug: 'coinbase'
        },
        {
            platform: 'eToro',
            logo: '/logos/etoro.png',
            type: 'Crypto & Multi-Asset Trading Platform',
            fees: 'Low trading fees, spreads apply',
            rates: 'Competitive spreads',
            speed: 'Instant execution',
            countries: '100+ countries',
            regulation: 'Regulated broker, strong compliance',
            ease: 'Easy (social trading features)',
            bestFor: 'Users who want crypto + stocks + copy trading',
            affiliateUrl: 'https://etoro.com/partners/placeholder',
            slug: 'etoro'
        }
    ],
    'trading-platform': [
        {
            platform: 'eToro',
            logo: '/logos/etoro.png',
            type: 'Crypto & Multi-Asset Trading Platform',
            fees: 'Low trading fees, spreads apply',
            rates: 'Competitive spreads',
            speed: 'Instant execution',
            countries: '100+ countries',
            regulation: 'Regulated broker, strong compliance',
            ease: 'Easy (social trading features)',
            bestFor: 'Users who want crypto + stocks + copy trading',
            affiliateUrl: 'https://etoro.com/partners/placeholder',
            slug: 'etoro'
        }
    ],
    'money-transfer': [
        {
            platform: 'Wise',
            logo: '/logos/wise.png',
            type: 'International Money Transfer',
            fees: 'Low and transparent',
            rates: 'Real mid-market exchange rate',
            speed: 'Same day to 2 business days',
            countries: '160+ countries',
            regulation: 'Regulated financial institution',
            ease: 'Very easy',
            bestFor: 'International transfers with low fees',
            affiliateUrl: 'https://wise.com/invite/placeholder',
            slug: 'wise'
        }
    ]
};
