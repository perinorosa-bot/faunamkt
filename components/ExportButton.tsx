'use client';

import { useState } from 'react';
import { type PostContent } from '@/lib/tokens';

export default function ExportButton({ post }: { post: PostContent }) {
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);

  const handleExport = async () => {
    if (post.type === 'video' && !post.backgroundUrl) {
      alert('Para exportar vídeo, carregue um vídeo de fundo primeiro.');
      return;
    }

    setExporting(true);
    setProgress(post.type === 'card' ? 'Gerando PNG...' : 'Renderizando vídeo (pode levar 30s-2min)...');

    try {
      const endpoint = post.type === 'card' ? '/api/render-card' : '/api/render-video';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      });

      if (!response.ok) throw new Error('Falha no render');

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fauna-${post.format}-${Date.now()}.${post.type === 'card' ? 'png' : 'mp4'}`;
      a.click();
      URL.revokeObjectURL(url);

      setProgress('✓ Exportado');
      setTimeout(() => setProgress(null), 2000);
    } catch (err) {
      console.error(err);
      setProgress('✗ Erro — ver console');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      {progress && (
        <span className="text-[10px] tracking-[0.16em] uppercase text-forest/60 font-mono">
          {progress}
        </span>
      )}
      <button
        onClick={handleExport}
        disabled={exporting}
        className="px-7 py-3 bg-terra text-cream rounded-sm text-[10px] tracking-[0.16em] uppercase font-bold hover:bg-[#A8431C] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {exporting ? 'Renderizando...' : `Exportar ${post.type === 'card' ? 'PNG' : 'MP4'}`}
      </button>
    </div>
  );
}
