export const metadata = {
    title: 'Privacy Policy | AffiliateBrand',
    description: 'Our privacy policy explains how we collect and protect your information.',
};

export default function PrivacyPage() {
    const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">Privacy Policy</h1>
            <div className="prose dark:prose-invert max-w-none">
                <p>Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information.</p>
                <p>We may collect limited technical data such as browser type, device information, and anonymized usage data to improve site performance and user experience.</p>
                <p>We do not sell, rent, or share personal information with third parties for marketing purposes.</p>
                <p>Affiliate tracking may use cookies or similar technologies to attribute commissions correctly. These technologies do not collect personally identifiable information.</p>
                <p>By using this website, you consent to this Privacy Policy.</p>
                <p className="font-bold mt-8">Last updated: {today}</p>
            </div>
        </main>
    );
}
