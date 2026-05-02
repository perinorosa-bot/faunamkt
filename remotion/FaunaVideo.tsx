/**
 * FAUNA · Composição de vídeo Remotion
 *
 * Cada frame é renderizado por este componente.
 * Rendering: framework decide o frame N, executa este componente,
 * captura o output e gera frame N do MP4 final.
 *
 * ESTRUTURA:
 * ┌─────────────────────────────┐
 * │ [Video de fundo]            │  <- video tag, loop
 * │ [Overlay forest]            │  <- gradiente cobrindo o vídeo
 * │ [Paper noise]               │  <- assinatura Fauna
 * │ [Eyebrow] [Title] [Sub]     │  <- texto animado
 * │ [Linha + signature]         │
 * └─────────────────────────────┘
 */

import React from 'react';
import {
  AbsoluteFill,
  Video,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import { COLORS, FORMATS, type PostContent } from '../lib/tokens';

export const FaunaVideoComposition: React.FC<{ post: PostContent }> = ({ post }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const isStory = post.format === 'story' || post.format === 'tiktok';
  const isLandscape = post.format === 'linkedin';

  // Escalas tipográficas (mesmas do card estático)
  const typeScale = {
    feed:     { eyebrow: 18, title: 72, subtitle: 28, signature: 16 },
    story:    { eyebrow: 22, title: 96, subtitle: 36, signature: 20 },
    tiktok:   { eyebrow: 22, title: 96, subtitle: 36, signature: 20 },
    linkedin: { eyebrow: 16, title: 56, subtitle: 22, signature: 14 },
  }[post.format];

  const padding = isStory ? 80 : isLandscape ? 60 : 80;
  const opacity = (post.backgroundOpacity ?? 45) / 100;

  /* ─── ANIMAÇÕES ─── */
  // Fade-in do título usando spring (movimento natural)
  const titleSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 200, stiffness: 80, mass: 0.6 },
  });

  // Cada elemento entra com delay diferente (stagger)
  const eyebrowOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const titleOpacity = interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], { extrapolateRight: 'clamp' });
  const signatureOpacity = interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' });

  // Variantes de animação para o título
  const titleTransform = (() => {
    switch (post.textAnimation) {
      case 'slide-up':
        return `translateY(${interpolate(frame, [10, 35], [40, 0], { extrapolateRight: 'clamp' })}px)`;
      case 'fade':
        return 'none';
      case 'typewriter':
      case 'none':
      default:
        return 'none';
    }
  })();

  // Para typewriter: cortar o título por caracteres
  const visibleTitle = (() => {
    if (post.textAnimation !== 'typewriter') return post.title;
    const totalChars = post.title.length;
    const charsToShow = Math.floor(interpolate(frame, [10, 60], [0, totalChars], { extrapolateRight: 'clamp' }));
    return post.title.slice(0, charsToShow);
  })();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.forest, fontFamily: 'Spathafold, sans-serif' }}>

      {/* Vídeo de fundo */}
      {post.backgroundUrl && (
        <Video
          src={post.backgroundUrl}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
          muted
          // loop é controlado pela duração da composição
        />
      )}

      {/* Overlay forest (controla legibilidade) */}
      <AbsoluteFill
        style={{
          background: post.backgroundUrl
            ? `linear-gradient(180deg,
                rgba(26,53,40,${opacity * 0.7}) 0%,
                rgba(26,53,40,${opacity}) 60%,
                rgba(15,26,18,${Math.min(opacity + 0.15, 0.95)}) 100%)`
            : 'transparent',
        }}
      />

      {/* Paper noise — assinatura Fauna */}
      <AbsoluteFill
        style={{
          opacity: 0.05,
          mixBlendMode: 'soft-light',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='250' height='250' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '250px 250px',
        }}
      />

      {/* CONTEÚDO */}
      <AbsoluteFill
        style={{
          padding,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: COLORS.cream,
        }}
      >
        {/* Eyebrow */}
        {post.eyebrow && (
          <div
            style={{
              fontSize: typeScale.eyebrow,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: COLORS.terra,
              fontWeight: 500,
              opacity: eyebrowOpacity,
            }}
          >
            {post.eyebrow}
          </div>
        )}

        {/* Centro */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            maxWidth: '90%',
          }}
        >
          <h2
            style={{
              fontSize: typeScale.title,
              fontWeight: 300,
              letterSpacing: '-0.025em',
              lineHeight: 1.05,
              margin: 0,
              color: COLORS.cream,
              opacity: titleOpacity,
              transform: titleTransform,
            }}
          >
            {visibleTitle}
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
                opacity: subtitleOpacity,
              }}
            >
              {post.subtitle}
            </p>
          )}
        </div>

        {/* Assinatura */}
        <div style={{ opacity: signatureOpacity }}>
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
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
