export const metadata = {
    title: 'Terms of Service | AffiliateBrand',
    description: 'Terms and conditions for using our website.',
};

export default function TermsPage() {
    const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">Terms of Service</h1>
            <div className="prose dark:prose-invert max-w-none">
                <p>By accessing this website, you agree to be bound by these Terms of Service.</p>
                <p>All content is provided “as is” without warranties of any kind. We make no guarantees regarding the accuracy or completeness of the information.</p>
                <p>Users are responsible for conducting their own research before engaging with any financial product.</p>
                <p>We reserve the right to update or modify these terms at any time without prior notice.</p>
                <p>Continued use of the website constitutes acceptance of the updated terms.</p>
                <p className="font-bold mt-8">Last updated: {today}</p>
            </div>
        </main>
    );
}
