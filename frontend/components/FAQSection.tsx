interface FAQItem {
    question: string;
    answer: string;
}

interface FAQSectionProps {
    faqs?: FAQItem[];
    productName: string;
}

export default function FAQSection({ faqs, productName }: FAQSectionProps) {
    if (!faqs || faqs.length === 0) return null;

    return (
        <section className="mt-12 mb-8 bg-white dark:bg-gray-800 p-8 rounded-lg border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Frequently Asked Questions about {productName}
            </h2>
            <div className="space-y-6">
                {faqs.map((faq, index) => (
                    <div key={index} className="border-b border-gray-100 dark:border-gray-700 last:border-0 pb-4 last:pb-0">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {faq.question}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                            {faq.answer}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
