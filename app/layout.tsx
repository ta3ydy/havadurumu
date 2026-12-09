import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mevsim — Akıllı Hava Durumu ve Kombin Asistanı',
  description:
    'Gerçek zamanlı hava durumu, saatlik ve 7 günlük tahminler, akıllı yaşam ipuçları ve yapay zekâ destekli kişisel kombin önerileri.',
  openGraph: {
    title: 'Mevsim — Akıllı Hava Durumu ve Kombin Asistanı',
    description:
      'Gerçek zamanlı hava durumu, saatlik ve 7 günlük tahminler, akıllı yaşam ipuçları ve yapay zekâ destekli kişisel kombin önerileri.',
    type: 'website',
    locale: 'tr_TR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mevsim — Akıllı Hava Durumu ve Kombin Asistanı',
    description:
      'Gerçek zamanlı hava durumu, saatlik ve 7 günlük tahminler, akıllı yaşam ipuçları ve yapay zekâ destekli kişisel kombin önerileri.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="tr"
      className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-sky-400/30" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
