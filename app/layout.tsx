import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Fraunces } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  weight: ['600'],
  variable: '--font-fraunces',
});

export const metadata: Metadata = {
  title: 'Café de Flores — Café de Especialidad',
  description:
    'Granos de origen, tueste propio y un ambiente único. Descubre Café de Flores, tu cafetería de especialidad con cafés, bebidas frías, panadería artesanal y postres caseros.',
  keywords: [
    'café de especialidad',
    'cafetería',
    'café aurora',
    'granos de origen',
    'tueste propio',
    'panadería artesanal',
  ],
  openGraph: {
    title: 'Café de Flores — Café de Especialidad',
    description:
      'Granos de origen, tueste propio y un ambiente único. Descubre nuestro menú de cafés, panadería y postres.',
    url: 'https://cafedeflores.mx',
    siteName: 'Café de Flores',
    type: 'website',
    locale: 'es_MX',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Café de Flores — Café de Especialidad',
    description:
      'Granos de origen, tueste propio y un ambiente único.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body bg-bone-50 text-ink-900">
        {children}
      </body>
    </html>
  );
}
