import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'BaseFlow',
    description: 'Real-time Base node monitoring and onchain actions.',
    other: {
      'fc:miniapp': JSON.stringify({
        version: 'next',
        imageUrl: 'https://picsum.photos/seed/baseflow/1200/630',
        button: {
          title: 'Launch BaseFlow',
          action: {
            type: 'launch_miniapp',
            name: 'BaseFlow',
            url: process.env.APP_URL || 'https://baseflow.app',
            splashImageUrl: 'https://picsum.photos/seed/baseflow-splash/1200/2100',
            splashBackgroundColor: '#0A0A0A',
          },
        },
      }),
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body suppressHydrationWarning className="antialiased min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
