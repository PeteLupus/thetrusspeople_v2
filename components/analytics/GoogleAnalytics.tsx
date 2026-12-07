'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { listenForTaps } from '@/lib/analytics';

const GA_ID = process.env.NEXT_PUBLIC_GA4_ID;

export default function GoogleAnalytics() {
    useEffect(() => listenForTaps(), []);

    if (!GA_ID) return null;

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_ID}');
                `}
            </Script>
        </>
    );
}
