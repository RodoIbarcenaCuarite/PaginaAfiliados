export const metadata = {
    title: 'Financial Disclaimer | AffiliateBrand',
    description: 'Important financial disclaimer regarding our content and affiliate relationships.',
};

export default function DisclaimerPage() {
    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">Financial Disclaimer</h1>
            <div className="prose dark:prose-invert max-w-none">
                <p>This website does not provide financial, investment, or legal advice.</p>
                <p>Any references to financial products or services are for informational purposes only and should not be considered recommendations.</p>
                <p>Digital assets and financial platforms involve risk. You should carefully evaluate your personal situation and consult with qualified professionals if necessary.</p>
                <p>We may earn commissions through affiliate partnerships, but this does not influence our editorial content.</p>
                <p>Use of this website is at your own risk.</p>
            </div>
        </main>
    );
}
