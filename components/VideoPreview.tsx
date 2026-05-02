'use client';

import { Player } from '@remotion/player';
import { FORMATS, type PostContent } from '@/lib/tokens';
import { FaunaVideoComposition } from '@/remotion/FaunaVideo';

export default function VideoPreview({ post }: { post: PostContent }) {
  const { width, height } = FORMATS[post.format];
  const fps = 30;
  const durationInFrames = (post.durationSeconds ?? 15) * fps;

  // Tamanho de exibição na tela
  const maxPreviewWidth = 600;
  const maxPreviewHeight = 700;
  const scale = Math.min(maxPreviewWidth / width, maxPreviewHeight / height);

  return (
    <div className="space-y-4">
      <div className="text-[9px] tracking-[0.24em] uppercase text-forest/45 font-medium text-center">
        {FORMATS[post.format].label} · {width} × {height} · {post.durationSeconds}s
      </div>

      <div
        style={{
          width: width * scale,
          height: height * scale,
          boxShadow: '0 24px 64px -24px rgba(26,53,40,0.25)',
          borderRadius: 8,
          overflow: 'hidden',
        }}
      >
        <Player
          component={FaunaVideoComposition}
          inputProps={{ post }}
          durationInFrames={durationInFrames}
          fps={fps}
          compositionWidth={width}
          compositionHeight={height}
          style={{
            width: '100%',
            height: '100%',
          }}
          controls
          loop
          autoPlay={false}
        />
      </div>

      <div className="text-[10px] text-forest/45 text-center font-mono">
        Player Remotion · {fps}fps · {durationInFrames} frames
      </div>
    </div>
  );
}
