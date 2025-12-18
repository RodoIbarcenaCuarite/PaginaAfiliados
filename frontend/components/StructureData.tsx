export default function StructureData({ data }: { data: any }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    );
}


export function generateRichProductSchema(product: any) {
    const schemas: any[] = [
        {
            "@type": "Product",
            "name": product.name,
            "description": product.description_short,
            "image": [
                `https://affiliatebrand.com/images/${product.slug}.jpg` // Placeholder
            ],
            "brand": {
                "@type": "Brand",
                "name": product.program_name
            },
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": product.rating.toString(),
                "bestRating": "5",
                "ratingCount": "124", // Static for demo
                "reviewCount": "124"
            },
            "offers": {
                "@type": "Offer",
                "url": product.affiliate_url,
                "priceCurrency": "USD",
                "price": "0", // Registration is usually free
                "availability": "https://schema.org/InStock"
            }
        },
        {
            "@type": "Review",
            "author": {
                "@type": "Organization",
                "name": "AffiliateBrand Editorial Team"
            },
            "datePublished": new Date().toISOString().split('T')[0], // Should be updated_at
            "reviewRating": {
                "@type": "Rating",
                "ratingValue": product.rating.toString(),
                "bestRating": "5"
            },
            "itemReviewed": {
                "@type": "Product",
                "name": product.name
            }
        }
    ];

    if (product.faqs && product.faqs.length > 0) {
        schemas.push({
            "@type": "FAQPage",
            "mainEntity": product.faqs.map((f: any) => ({
                "@type": "Question",
                "name": f.question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": f.answer
                }
            }))
        });
    }

    return {
        "@context": "https://schema.org",
        "@graph": schemas
    };
}

