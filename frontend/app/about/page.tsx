export const metadata = {
    title: 'About Us | AffiliateBrand',
    description: 'Learn about our mission to provide clear, unbiased financial comparisons.',
};

export default function AboutPage() {
    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">About Us</h1>
            <div className="prose dark:prose-invert max-w-none">
                <p>We are an independent, content-driven platform dedicated to helping users compare and understand financial tools and digital services.</p>
                <p>Our goal is to provide clear, unbiased, and research-based information so users can make informed decisions when choosing financial products such as exchanges, payment platforms, and digital wallets.</p>
                <p>We do not offer financial advice. All information published on this website is for educational and informational purposes only.</p>
                <p>Some links on this site are affiliate links. This means we may earn a commission if you choose to sign up through those links, at no additional cost to you.</p>
                <p>Our editorial process focuses on transparency, accuracy, and user trust.</p>
            </div>
        </main>
    );
}
