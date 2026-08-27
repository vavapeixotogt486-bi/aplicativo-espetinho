import type { Metadata } from 'next';
import './globals.css';
import './menu.css';
import './assets.css';
import './theme.css';

export const metadata: Metadata = {
  title: 'Espetinho Peixoto | Gestão de Pedidos',
  description: 'Controle de mesas e pedidos do Espetinho Peixoto.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
