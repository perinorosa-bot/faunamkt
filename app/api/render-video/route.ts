/**
 * POST /api/render-video
 *
 * Recebe um PostContent, dispara render do Remotion e devolve o MP4.
 *
 * IMPORTANTE: Em produção, este render deve rodar em background (queue).
 * Para o MVP roda síncrono (timeout maior).
 */

import { NextRequest, NextResponse } from 'next/server';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'path';
import { promises as fs } from 'fs';
import os from 'os';

export const maxDuration = 300; // 5 min — Remotion render pode levar tempo

export async function POST(req: NextRequest) {
  try {
    const post = await req.json();

    // 1. Bundle do Remotion (compila a composição React em código executável)
    const bundleLocation = await bundle({
      entryPoint: path.join(process.cwd(), 'remotion/index.ts'),
      // Usa webpack para empacotar a composição
    });

    // 2. Seleciona a composição (definida em remotion/index.ts)
    const composition = await selectComposition({
      serveUrl: bundleLocation,
      id: 'FaunaVideo',
      inputProps: { post },
    });

    // 3. Define output temporário
    const outputPath = path.join(os.tmpdir(), `fauna-${Date.now()}.mp4`);

    // 4. Renderiza
    await renderMedia({
      composition: {
        ...composition,
        durationInFrames: (post.durationSeconds ?? 15) * 30,
      },
      serveUrl: bundleLocation,
      codec: 'h264',
      outputLocation: outputPath,
      inputProps: { post },
    });

    // 5. Lê o arquivo e retorna
    const file = await fs.readFile(outputPath);
    await fs.unlink(outputPath); // limpa o temp

    return new NextResponse(file, {
      headers: {
        'Content-Type': 'video/mp4',
        'Content-Disposition': `attachment; filename="fauna-${post.format}.mp4"`,
      },
    });
  } catch (err) {
    console.error('Render error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Render failed' },
      { status: 500 }
    );
  }
}
