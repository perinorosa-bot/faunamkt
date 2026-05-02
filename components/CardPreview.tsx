'use client';

import { COLORS, FORMATS, type PostContent } from '@/lib/tokens';

export default function CardPreview({ post }: { post: PostContent }) {
  const { width, height } = FORMATS[post.format];

  // Escala para caber na tela. O preview reduz proporcionalmente.
  const maxPreviewWidth = 600;
  const maxPreviewHeight = 700;
  const scale = Math.min(maxPreviewWidth / width, maxPreviewHeight / height);

  return (
    <div className="space-y-4">
      <div className="text-[9px] tracking-[0.24em] uppercase text-forest/45 font-medium text-center">
        {FORMATS[post.format].label} · {width} × {height}
      </div>

      <div
        style={{
          width: width * scale,
          height: height * scale,
          position: 'relative',
          boxShadow: '0 24px 64px -24px rgba(26,53,40,0.25)',
          borderRadius: 8,
          overflow: 'hidden',
        }}
      >
        <CardCanvas post={post} width={width} height={height} />
      </div>

      <div className="text-[10px] text-forest/45 text-center font-mono">
        Preview · escala {(scale * 100).toFixed(0)}%
      </div>
    </div>
  );
}

/**
 * O canvas real do card, em tamanho 1:1 com escala CSS via parent.
 * Esta mesma estrutura é replicada server-side para gerar o PNG.
 */
function CardCanvas({
  post,
  width,
  height,
}: {
  post: PostContent;
  width: number;
  height: number;
}) {
  const isStory = post.format === 'story' || post.format === 'tiktok';
  const isLandscape = post.format === 'linkedin';

  // Escalas tipográficas adaptadas por formato
  const typeScale = {
    feed:     { eyebrow: 18, title: 72, subtitle: 28, signature: 16 },
    story:    { eyebrow: 22, title: 96, subtitle: 36, signature: 20 },
    tiktok:   { eyebrow: 22, title: 96, subtitle: 36, signature: 20 },
    linkedin: { eyebrow: 16, title: 56, subtitle: 22, signature: 14 },
  }[post.format];

  const padding = isStory ? 80 : isLandscape ? 60 : 80;
  const opacity = (post.backgroundOpacity ?? 45) / 100;

  return (
    <div
      style={{
        width,
        height,
        position: 'absolute',
        top: 0,
        left: 0,
        transform: `scale(${600 / Math.max(width, 600)})`,
        transformOrigin: 'top left',
        background: post.backgroundUrl ? '#000' : COLORS.forest,
        overflow: 'hidden',
      }}
    >
      {/* Background image */}
      {post.backgroundUrl && (
        <img
          src={post.backgroundUrl}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      )}

      {/* Forest overlay (controla legibilidade) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: post.backgroundUrl
            ? `linear-gradient(180deg, rgba(26,53,40,${opacity * 0.7}) 0%, rgba(26,53,40,${opacity}) 60%, rgba(15,26,18,${Math.min(opacity + 0.15, 0.95)}) 100%)`
            : 'transparent',
        }}
      />

      {/* Paper noise overlay — assinatura Fauna */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.05,
          mixBlendMode: 'soft-light',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='250' height='250' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '250px 250px',
        }}
      />

      {/* CONTEÚDO */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: COLORS.cream,
          fontFamily: 'Spathafold, sans-serif',
        }}
      >
        {/* TOP: eyebrow */}
        {post.eyebrow && (
          <div
            style={{
              fontSize: typeScale.eyebrow,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: COLORS.terra,
              fontWeight: 500,
            }}
          >
            {post.eyebrow}
          </div>
        )}

        {/* CENTER: título + subtítulo */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: '90%' }}>
          <h2
            style={{
              fontSize: typeScale.title,
              fontWeight: 300,
              letterSpacing: '-0.025em',
              lineHeight: 1.05,
              margin: 0,
              color: COLORS.cream,
            }}
          >
            {post.title}
          </h2>

          {post.subtitle && (
            <p
              style={{
                fontSize: typeScale.subtitle,
                fontWeight: 400,
                lineHeight: 1.45,
                marginTop: 32,
                color: 'rgba(237,229,208,0.75)',
                maxWidth: '85%',
              }}
            >
              {post.subtitle}
            </p>
          )}
        </div>

        {/* BOTTOM: linha + assinatura */}
        <div>
          <div
            style={{
              height: 1,
              background: 'rgba(237,229,208,0.25)',
              marginBottom: 24,
              width: '40%',
            }}
          />
          <div
            style={{
              fontSize: typeScale.signature,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(237,229,208,0.55)',
              fontWeight: 500,
            }}
          >
            {post.signature}
          </div>
        </div>
      </div>
    </div>
  );
}
