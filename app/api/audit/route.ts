import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    const { url } = await req.json();

    if (!url) {
        return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Determine scores deterministically based on URL length to be consistent
    const getScore = (seed: string) => {
        let hash = 0;
        for (let i = 0; i < seed.length; i++) {
            hash = ((hash << 5) - hash) + seed.charCodeAt(i);
            hash |= 0;
        }
        return Math.abs(hash % 40) + 50; // Returns 50-90
    };

    const overall = getScore(url);
    const performance = getScore(url + 'perf');
    const seo = getScore(url + 'seo');
    const accessibility = getScore(url + 'a11y');

    return NextResponse.json({
        url,
        scores: {
            overall,
            performance,
            seo,
            accessibility,
        },
        issues: [
            { type: 'error', message: 'Missing meta description on homepage' },
            { type: 'warning', message: 'Images missing alt text attributes' },
            { type: 'success', message: 'SSL certificate is valid' },
            { type: 'warning', message: 'Low text-to-HTML ratio' }
        ]
    });
}
