'use client';

import { trackClick } from '@/lib/api';
import { useState } from 'react';

interface AffiliateButtonProps {
    productId: number;
    affiliateUrl: string;
    sourcePage: string;
    label?: string;
    className?: string;
}

export default function AffiliateButton({ productId, affiliateUrl, sourcePage, label = 'Visit Site', className = '' }: AffiliateButtonProps) {
    const [loading, setLoading] = useState(false);

    const handleClick = async () => {
        setLoading(true);
        try {
            // Attempt tracking
            await trackClick(productId, sourcePage);
        } catch (error) {
            console.warn('Tracking skipped (likely adblocker), redirecting anyway.');
        } finally {
            // ALWAYS redirect, even if tracking failed
            window.open(affiliateUrl, '_blank', 'noopener,noreferrer');
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleClick}
            disabled={loading}
            className={`px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors ${className}`}
        >
            {loading ? 'Redirecting...' : label}
        </button>
    );
}
