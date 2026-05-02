'use client';

import { useState, useRef } from 'react';
import { COLORS, FORMATS, type PostContent, type FormatKey } from '@/lib/tokens';
import CardPreview from '@/components/CardPreview';
import VideoPreview from '@/components/VideoPreview';
import ExportButton from '@/components/ExportButton';

const PRESET_TEMPLATES = [
  {
    id: 'editorial',
    name: 'Editorial',
    description: 'Frase grande sobre fundo, eyebrow em terra',
    eyebrow: 'CONSERVAÇÃO QUE VOCÊ PODE VER',
    title: 'É o planeta deles também.',
    subtitle: 'Conheça os projetos. Escolha uma causa. Doe direto.',
  },
  {
    id: 'data',
    name: 'Dado de campo',
    description: 'Número grande + contexto',
    eyebrow: 'PANTANAL · 2026',
    title: 'Femea com filhotes confirmada.',
    subtitle: 'Quarto registro este ano da Onça-Pintada (Panthera onca).',
  },
  {
    id: 'quote',
    name: 'Citação',
    description: 'Para Substack ou trecho de pesquisa',
    eyebrow: 'CADERNO DE CAMPO',
    title: '"Trabalhei por anos com o que estamos destruindo. Agora quero documentar o que ainda existe."',
    subtitle: '— do Substack',
  },
];

export default function StudioPage() {
  const [contentType, setContentType] = useState<'card' | 'video'>('card');
  const [format, setFormat] = useState<FormatKey>('feed');
  const [eyebrow, setEyebrow] = useState('CONSERVAÇÃO QUE VOCÊ PODE VER');
  const [title, setTitle] = useState('É o planeta deles também.');
  const [subtitle, setSubtitle] = useState('Conheça os projetos. Escolha uma causa. Doe direto.');
  const [signature, setSignature] = useState('fauna · @fauna_conservacao');
  const [backgroundUrl, setBackgroundUrl] = useState('');
  const [backgroundOpacity, setBackgroundOpacity] = useState(45);
  const [textAnimation, setTextAnimation] = useState<'fade' | 'slide-up' | 'typewriter' | 'none'>('fade');
  const [duration, setDuration] = useState(15);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const post: PostContent = {
    type: contentType,
    format,
    eyebrow,
    title,
    subtitle,
    signature,
    backgroundUrl,
    backgroundOpacity,
    textAnimation,
    durationSeconds: duration,
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Para o MVP usamos blob URL local. Em produção: upload para S3/Cloudinary.
    const url = URL.createObjectURL(file);
    setBackgroundUrl(url);
  };

  const applyPreset = (preset: typeof PRESET_TEMPLATES[0]) => {
    setEyebrow(preset.eyebrow);
    setTitle(preset.title);
    setSubtitle(preset.subtitle);
  };

  return (
    <main className="min-h-screen bg-moonstone">
      {/* HEADER */}
      <header className="border-b border-forest/10 px-8 py-5 bg-white/40 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <div>
            <div className="text-[9px] tracking-[0.32em] uppercase text-terra font-medium mb-1">
              Fauna · Studio
            </div>
            <h1 className="text-xl font-light text-forest tracking-tight">
              Editor de conteúdo
            </h1>
          </div>
          <ExportButton post={post} />
        </div>
      </header>

      {/* GRID: SIDEBAR + PREVIEW */}
      <div className="grid grid-cols-[420px_1fr] gap-0 max-w-[1600px] mx-auto">

        {/* ─── SIDEBAR ─── */}
        <aside className="border-r border-forest/10 bg-white/30 p-8 space-y-8 overflow-y-auto" style={{ height: 'calc(100vh - 81px)' }}>

          {/* TIPO DE CONTEÚDO */}
          <section>
            <Label>Tipo</Label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <TabButton
                active={contentType === 'card'}
                onClick={() => setContentType('card')}
              >
                Card estático
              </TabButton>
              <TabButton
                active={contentType === 'video'}
                onClick={() => setContentType('video')}
              >
                Vídeo / Reels
              </TabButton>
            </div>
          </section>

          {/* FORMATO */}
          <section>
            <Label>Formato</Label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {(Object.keys(FORMATS) as FormatKey[]).map((key) => (
                <TabButton
                  key={key}
                  active={format === key}
                  onClick={() => setFormat(key)}
                >
                  <div className="text-left">
                    <div>{FORMATS[key].label}</div>
                    <div className="text-[9px] opacity-50 font-mono mt-0.5">
                      {FORMATS[key].aspect}
                    </div>
                  </div>
                </TabButton>
              ))}
            </div>
          </section>

          {/* PRESETS */}
          <section>
            <Label>Templates</Label>
            <div className="space-y-2 mt-2">
              {PRESET_TEMPLATES.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => applyPreset(preset)}
                  className="w-full text-left p-3 border border-forest/15 rounded-md hover:border-terra/50 hover:bg-terra/5 transition-all"
                >
                  <div className="text-sm font-medium text-forest">{preset.name}</div>
                  <div className="text-xs text-forest/55 mt-0.5">{preset.description}</div>
                </button>
              ))}
            </div>
          </section>

          {/* TEXTO */}
          <section className="space-y-4">
            <Label>Conteúdo</Label>

            <Field
              label="Eyebrow"
              value={eyebrow}
              onChange={setEyebrow}
              placeholder="ETIQUETA · 2026"
            />

            <Field
              label="Título principal"
              value={title}
              onChange={setTitle}
              multiline
            />

            <Field
              label="Subtítulo"
              value={subtitle}
              onChange={setSubtitle}
              multiline
            />

            <Field
              label="Assinatura"
              value={signature}
              onChange={setSignature}
              placeholder="fauna · @perfil"
            />
          </section>

          {/* FUNDO */}
          <section className="space-y-4">
            <Label>Fundo</Label>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept={contentType === 'video' ? 'video/*' : 'image/*'}
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full px-4 py-3 border border-dashed border-forest/30 rounded-md text-sm text-forest/65 hover:border-forest/60 hover:text-forest transition-all"
              >
                {backgroundUrl
                  ? `✓ ${contentType === 'video' ? 'Vídeo' : 'Imagem'} carregada — trocar`
                  : `+ Carregar ${contentType === 'video' ? 'vídeo' : 'imagem'} de fundo`}
              </button>
              {backgroundUrl && (
                <button
                  onClick={() => setBackgroundUrl('')}
                  className="text-[10px] tracking-[0.16em] uppercase text-forest/40 mt-2 hover:text-terra"
                >
                  Remover fundo
                </button>
              )}
            </div>

            {/* TRANSPARÊNCIA — o controle que ela pediu */}
            {backgroundUrl && (
              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-[9px] tracking-[0.24em] uppercase text-forest/50 font-medium">
                    Escurecimento
                  </span>
                  <span className="font-mono text-xs text-forest">{backgroundOpacity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  value={backgroundOpacity}
                  onChange={(e) => setBackgroundOpacity(Number(e.target.value))}
                  className="w-full accent-terra"
                />
                <div className="text-[10px] text-forest/45 mt-1.5 leading-relaxed">
                  Quanto o forest cobre o fundo. Maior = texto mais legível, fundo menos visível.
                </div>
              </div>
            )}
          </section>

          {/* OPÇÕES DE VÍDEO */}
          {contentType === 'video' && (
            <section className="space-y-4 pt-4 border-t border-forest/10">
              <Label>Animação</Label>

              <div>
                <span className="text-[9px] tracking-[0.24em] uppercase text-forest/50 font-medium block mb-2">
                  Entrada do texto
                </span>
                <div className="grid grid-cols-2 gap-1">
                  {(['fade', 'slide-up', 'typewriter', 'none'] as const).map((anim) => (
                    <TabButton
                      key={anim}
                      active={textAnimation === anim}
                      onClick={() => setTextAnimation(anim)}
                      small
                    >
                      {anim}
                    </TabButton>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-[9px] tracking-[0.24em] uppercase text-forest/50 font-medium">
                    Duração
                  </span>
                  <span className="font-mono text-xs text-forest">{duration}s</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  step="5"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full accent-terra"
                />
              </div>
            </section>
          )}

        </aside>

        {/* ─── PREVIEW ─── */}
        <div className="p-12 flex items-center justify-center" style={{ minHeight: 'calc(100vh - 81px)' }}>
          <div className="max-w-full max-h-full">
            {contentType === 'card' ? (
              <CardPreview post={post} />
            ) : (
              <VideoPreview post={post} />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

/* ─── Componentes auxiliares de UI ─── */

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[9px] tracking-[0.32em] uppercase text-terra font-medium block">
      {children}
    </span>
  );
}

function TabButton({
  active,
  onClick,
  children,
  small,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  small?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        ${small ? 'px-2 py-1.5 text-[10px]' : 'px-3 py-2.5 text-xs'}
        rounded-md transition-all border
        ${active
          ? 'bg-forest text-cream border-forest'
          : 'bg-transparent text-forest/65 border-forest/15 hover:border-forest/40 hover:text-forest'
        }
      `}
    >
      {children}
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  return (
    <div>
      <span className="text-[9px] tracking-[0.24em] uppercase text-forest/50 font-medium block mb-1.5">
        {label}
      </span>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={2}
          className="w-full bg-moonstone border border-forest/15 rounded-md px-3 py-2 text-sm text-forest font-sans outline-none focus:border-terra transition-all resize-y min-h-[60px]"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-moonstone border border-forest/15 rounded-md px-3 py-2 text-sm text-forest font-sans outline-none focus:border-terra transition-all"
        />
      )}
    </div>
  );
}
