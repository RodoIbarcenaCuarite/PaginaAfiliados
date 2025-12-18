import StructureData from '@/components/StructureData';

export const metadata = {
    title: 'Frequently Asked Questions (FAQ) | AffiliateBrand',
    description: 'Common questions about our financial reviews, affiliate commissions, and editorial standards.',
};

export default function FAQPage() {
    const faqData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Is this website a financial advisor?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No. We do not provide financial, investment, or legal advice. All information on this website is for educational and informational purposes only."
                }
            },
            {
                "@type": "Question",
                "name": "How does this website make money?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We may earn a commission through affiliate partnerships when users click on certain links and sign up for a service. This comes at no additional cost to the user."
                }
            },
            {
                "@type": "Question",
                "name": "Are the reviews and comparisons unbiased?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our content is created by an independent editorial team based on research, publicly available information, and platform features. Affiliate relationships do not influence our evaluations."
                }
            },
            {
                "@type": "Question",
                "name": "Is it safe to use the platforms mentioned on this site?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "All platforms featured are well-known financial or digital service providers. However, users should always conduct their own research and assess their personal risk tolerance."
                }
            },
            {
                "@type": "Question",
                "name": "Do you store personal or financial information?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No. We do not collect or store sensitive personal or financial information."
                }
            },
            {
                "@type": "Question",
                "name": "How often is the content updated?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Content is reviewed and updated periodically to ensure accuracy, but we cannot guarantee that all information remains current at all times."
                }
            }
        ]
    };

    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <StructureData data={faqData} />
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-12 text-center">Frequently Asked Questions</h1>

            <div className="space-y-8">
                {faqData.mainEntity.map((item, index) => (
                    <div key={index} className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{item.name}</h2>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                            {item.acceptedAnswer.text}
                        </p>
                    </div>
                ))}
            </div>
        </main>
    );
}
