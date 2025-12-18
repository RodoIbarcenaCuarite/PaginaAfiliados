export const metadata = {
    title: 'Contact Us | AffiliateBrand',
    description: 'Get in touch with us for questions, feedback, or partnerships.',
};

export default function ContactPage() {
    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">Contact Us</h1>
            <div className="prose dark:prose-invert max-w-none">
                <p>If you have questions, feedback, or partnership inquiries, you can reach us at:</p>
                <p className="font-bold text-lg">Email: contact@affiliatebrand.com</p>
                <p>We aim to respond to all legitimate inquiries within a reasonable timeframe.</p>
            </div>
        </main>
    );
}
