# Fauna Studio

Editor web para gerar **cards estáticos** (Instagram, LinkedIn) e **vídeos curtos** (Reels, TikTok) com a identidade Fauna — paleta forest/terra, Spathafold, paper noise, sem itálicos.

Replica a base do CACD adicionando: vídeos com fundo regulável, formatos múltiplos, preview ao vivo.

---

## ⚙️ O que é cada parte

```
fauna-studio/
├─ app/
│  ├─ page.tsx                 ← Editor principal (sidebar + preview)
│  ├─ layout.tsx
│  ├─ globals.css              ← Spathafold + Tailwind + paper noise
│  └─ api/
│     ├─ render-card/route.ts  ← Gera PNG via Puppeteer
│     └─ render-video/route.ts ← Gera MP4 via Remotion
├─ components/
│  ├─ CardPreview.tsx          ← Preview ao vivo dos cards
│  ├─ VideoPreview.tsx         ← Player Remotion no editor
│  └─ ExportButton.tsx         ← Dispara render e baixa o arquivo
├─ remotion/
│  ├─ FaunaVideo.tsx           ← A composição animada (texto sobre vídeo)
│  └─ index.ts                 ← Registra a composição
├─ lib/
│  └─ tokens.ts                ← Cores, fontes, formatos (única fonte de verdade)
├─ public/fonts/               ← Spathafold (woff2/woff/otf/ttf)
└─ tailwind.config.ts          ← Tokens Fauna como classes Tailwind
```

---

## 🚀 Como rodar

```bash
cd fauna-studio
npm install
npm run dev
```

Abre `http://localhost:3000`. O editor já carrega com um exemplo "É o planeta deles também".

---

## 🎬 Fluxo de uso

### Para fazer um card estático:
1. Aba **Card estático** (default)
2. Escolhe o formato: Feed (1:1), Story (9:16) ou LinkedIn (1.91:1)
3. Edita texto na sidebar, vê preview ao vivo
4. Opcional: carrega imagem de fundo + ajusta escurecimento (slider 0-90%)
5. Clica **Exportar PNG** → arquivo baixa direto

### Para fazer um Reel/TikTok:
1. Aba **Vídeo / Reels**
2. Formato Story ou TikTok (9:16)
3. **Carrega um vídeo de fundo** (ex: footage de natureza, drone, animal)
4. Ajusta escurecimento para texto ficar legível
5. Escolhe animação do texto: fade, slide-up, typewriter ou none
6. Define duração (5-60s)
7. Clica **Exportar MP4** → render server-side via Remotion (30s-2min)

---

## 🎨 Templates inclusos (presets)

- **Editorial** — frase grande, eyebrow em terra. Para manifestos.
- **Dado de campo** — número + contexto. Para descobertas.
- **Citação** — para trechos do Substack ou pesquisa.

Adicionar novos: edita `PRESET_TEMPLATES` em `app/page.tsx`.

---

## 🔧 Customizar

### Trocar paleta ou fonte:
Edita `lib/tokens.ts` — muda em todos os templates simultaneamente (cards e vídeos).

### Mudar layout dos templates:
- Cards estáticos: `components/CardPreview.tsx` (e o HTML em `api/render-card/route.ts` — manter sincronizados)
- Vídeos: `remotion/FaunaVideo.tsx`

### Adicionar novo formato (ex: 4:5 LinkedIn carousel):
Adiciona em `FORMATS` no `lib/tokens.ts` + escala tipográfica nos `typeScale` dos componentes.

---

## 📋 Roadmap (próximas iterações)

**MVP atual cobre:**
- ✅ 4 formatos (Feed/Story/LinkedIn/TikTok)
- ✅ Cards estáticos com upload de imagem + transparência
- ✅ Vídeos com fundo + overlay + texto animado (4 estilos)
- ✅ Exportação PNG e MP4
- ✅ Identidade Fauna fiel (Spathafold, forest/terra, paper noise, sem itálico)

**Próximas features (quando precisar):**
- Biblioteca de assets (pasta de fotos/vídeos reutilizáveis)
- Multi-usuário com login (você + 1-2 pessoas)
- Histórico de posts gerados
- Integração com Buffer/Meta API para agendar posts
- Carrosséis (múltiplos cards em sequência)
- Narração via TTS (texto → áudio + lip-sync de legenda)
- Templates por tipo de conteúdo (espécie em foco, projeto novo, dado IUCN)

---

## ⚠️ Notas técnicas

**Render de vídeo é pesado.** Em desenvolvimento local, um Reel de 15s leva 30s-2min para renderizar. Em produção:
- Vercel Functions têm limite de 5min — funciona para vídeos curtos
- Para vídeos longos, mover render para fila (Inngest, Trigger.dev) ou serviço dedicado (AWS Lambda, Modal)

**Puppeteer no Vercel** precisa do `@sparticuz/chromium`. Se for deploy, trocar `puppeteer` por `puppeteer-core` + `@sparticuz/chromium`.

**Fontes em produção**: a Spathafold já está em `public/fonts/` e é carregada por `globals.css`. No Puppeteer/Remotion ela é carregada via URL local — em produção ajustar o caminho absoluto.

---

## 🤝 Filosofia

A plataforma **substitui o Canva apenas para conteúdos repetitivos da Fauna**. Para criação editorial mais livre (carrosséis longos, cards muito personalizados), continua valendo Canva.

O ganho é: tudo que tem **identidade Fauna fixa** (frase + fundo + assinatura) sai daqui em segundos, sem risco de drift visual entre posts.
