/**
 * POST /api/render-card
 *
 * Renderiza card estático usando Puppeteer (mais fácil de manter
 * fidelidade visual com o preview do que recriar tudo em Canvas API).
 */

import { NextRequest, NextResponse } from 'next/server';
import puppeteer from 'puppeteer';
import { FORMATS, COLORS, type PostContent } from '@/lib/tokens';

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const post: PostContent = await req.json();
    const { width, height } = FORMATS[post.format];

    const html = renderCardHTML(post, width, height);

    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const page = await browser.newPage();
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: 'networkidle0' });

    const screenshot = await page.screenshot({ type: 'png', omitBackground: false });
    await browser.close();

    return new NextResponse(screenshot, {
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': `attachment; filename="fauna-${post.format}.png"`,
      },
    });
  } catch (err) {
    console.error('Card render error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Render failed' },
      { status: 500 }
    );
  }
}

/**
 * Gera o HTML do card. Mantém fidelidade 1:1 com o preview do React.
 */
function renderCardHTML(post: PostContent, width: number, height: number): string {
  const isStory = post.format === 'story' || post.format === 'tiktok';
  const isLandscape = post.format === 'linkedin';

  const typeScale = {
    feed:     { eyebrow: 18, title: 72, subtitle: 28, signature: 16 },
    story:    { eyebrow: 22, title: 96, subtitle: 36, signature: 20 },
    tiktok:   { eyebrow: 22, title: 96, subtitle: 36, signature: 20 },
    linkedin: { eyebrow: 16, title: 56, subtitle: 22, signature: 14 },
  }[post.format];

  const padding = isStory ? 80 : isLandscape ? 60 : 80;
  const opacity = (post.backgroundOpacity ?? 45) / 100;

  return `<!DOCTYPE html>
<html>
<head>
<style>
  @font-face {
    font-family: 'Spathafold';
    src: url('http://localhost:3000/fonts/SpathaFold.woff2') format('woff2');
    font-weight: 100 900;
    font-style: normal;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { margin: 0; }
  .card {
    width: ${width}px;
    height: ${height}px;
    background: ${post.backgroundUrl ? '#000' : COLORS.forest};
    position: relative;
    overflow: hidden;
    font-family: 'Spathafold', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .bg-img {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover;
  }
  .overlay {
    position: absolute; inset: 0;
    background: ${post.backgroundUrl
      ? `linear-gradient(180deg, rgba(26,53,40,${opacity * 0.7}) 0%, rgba(26,53,40,${opacity}) 60%, rgba(15,26,18,${Math.min(opacity + 0.15, 0.95)}) 100%)`
      : 'transparent'};
  }
  .noise {
    position: absolute; inset: 0;
    opacity: 0.05;
    mix-blend-mode: soft-light;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='250' height='250' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 250px 250px;
  }
  .content {
    position: absolute; inset: 0;
    padding: ${padding}px;
    display: flex; flex-direction: column; justify-content: space-between;
    color: ${COLORS.cream};
  }
  .eyebrow {
    font-size: ${typeScale.eyebrow}px;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: ${COLORS.terra};
    font-weight: 500;
  }
  .center { flex: 1; display: flex; flex-direction: column; justify-content: center; max-width: 90%; }
  .title {
    font-size: ${typeScale.title}px;
    font-weight: 300;
    letter-spacing: -0.025em;
    line-height: 1.05;
    color: ${COLORS.cream};
  }
  .subtitle {
    font-size: ${typeScale.subtitle}px;
    font-weight: 400;
    line-height: 1.45;
    margin-top: 32px;
    color: rgba(237,229,208,0.75);
    max-width: 85%;
  }
  .rule {
    height: 1px;
    background: rgba(237,229,208,0.25);
    margin-bottom: 24px;
    width: 40%;
  }
  .signature {
    font-size: ${typeScale.signature}px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgba(237,229,208,0.55);
    font-weight: 500;
  }
</style>
</head>
<body>
<div class="card">
  ${post.backgroundUrl ? `<img class="bg-img" src="${post.backgroundUrl}" />` : ''}
  <div class="overlay"></div>
  <div class="noise"></div>
  <div class="content">
    ${post.eyebrow ? `<div class="eyebrow">${escapeHtml(post.eyebrow)}</div>` : '<div></div>'}
    <div class="center">
      <h2 class="title">${escapeHtml(post.title)}</h2>
      ${post.subtitle ? `<p class="subtitle">${escapeHtml(post.subtitle)}</p>` : ''}
    </div>
    <div>
      <div class="rule"></div>
      <div class="signature">${escapeHtml(post.signature || '')}</div>
    </div>
  </div>
</div>
</body>
</html>`;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]!);
}
