import type { Metadata } from 'next';
import { metadata as rootMetadata } from '@/app/layout';
import { metadata as productsMetadata } from '@/app/products/page';
import { metadata as ourWorkMetadata } from '@/app/our-work/layout';
import { metadata as faqMetadata } from '@/app/faq/layout';
import { metadata as quoteMetadata } from '@/app/quote/page';
import { metadata as blogMetadata } from '@/app/blog/page';
import { PRODUCT_PAGES, ADDRESS, PHONE, SERVICE_AREAS } from '@/lib/constants';
import { getAllPosts } from '@/lib/blog';

// /llms.txt: a plain text map of the site for AI engines (llmstxt.org format).
// Every line is read from a constant or a page's own metadata, so nothing here says
// more than the site already does.
export const dynamic = 'force-static';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://thetrusspeople.com.au';

function titleOf(meta: Metadata): string {
    const t = meta.title;
    if (typeof t === 'string') return t;
    if (t && 'absolute' in t && t.absolute) return t.absolute;
    if (t && 'default' in t && t.default) return t.default;
    return '';
}

export function GET() {
    const pages: { title: string; path: string; description: string }[] = [
        { title: titleOf(rootMetadata), path: '/', description: rootMetadata.description ?? '' },
        { title: titleOf(productsMetadata), path: '/products', description: productsMetadata.description ?? '' },
        ...Object.values(PRODUCT_PAGES).map((p) => ({
            title: p.metaTitle,
            path: `/products/${p.slug}`,
            description: p.metaDescription,
        })),
        { title: titleOf(ourWorkMetadata), path: '/our-work', description: ourWorkMetadata.description ?? '' },
        { title: titleOf(faqMetadata), path: '/faq', description: faqMetadata.description ?? '' },
        { title: titleOf(quoteMetadata), path: '/quote', description: quoteMetadata.description ?? '' },
        { title: titleOf(blogMetadata), path: '/blog', description: blogMetadata.description ?? '' },
        ...getAllPosts().map((post) => ({
            title: post.title,
            path: `/blog/${post.slug}`,
            description: post.description,
        })),
    ];

    const lines = [
        '# The Truss People',
        '',
        `> ${rootMetadata.description}`,
        '',
        `Address: ${ADDRESS}`,
        `Phone: ${PHONE}`,
        `Service areas: ${SERVICE_AREAS.join(', ')}`,
        '',
        '## Pages',
        '',
        ...pages.map((p) => `- [${p.title}](${BASE_URL}${p.path}): ${p.description}`),
        '',
    ];

    // Each em or en dash in a title or description becomes a comma here only (Main's ruling,
    // 9 Dec 2026); the pages' own metadata is left as it is.
    const dash = new RegExp(`\\s*[${String.fromCharCode(0x2014, 0x2013)}]\\s*`, 'g');

    return new Response(lines.join('\n').replace(dash, ', '), {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
}
