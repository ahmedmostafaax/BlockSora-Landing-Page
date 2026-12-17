import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import IconSprite from '@/components/IconSprite';
import SiteFooter from '@/components/SiteFooter';
import SiteChrome from '@/components/SiteChrome';

export const metadata: Metadata = {
  title: 'Blocksora | نبني. نسوّق. وأنت تكبر.',
  description: 'Blocksora شريكك الواحد للتسويق والتكنولوجيا: برمجيات مخصصة، متاجر إلكترونية وتسويق رقمي.',
  icons: { icon: '/assets/logo-stack.png' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="stylesheet" href="/assets/style.css" />
      </head>
      <body>
        <IconSprite />
        <a className="skip" href="#top">تخطّى للمحتوى</a>
        {children}
        <SiteFooter />
        <SiteChrome />
      </body>
    </html>
  );
}
