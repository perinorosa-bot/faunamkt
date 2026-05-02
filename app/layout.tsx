import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fauna Studio · Editor de conteúdo',
  description: 'Crie cards e vídeos para Instagram, LinkedIn, TikTok com a identidade Fauna.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
