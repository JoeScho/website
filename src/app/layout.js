import { Fraunces, Instrument_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import CommandPalette from '../components/CommandPalette';
import { profile } from '../data/profile';
import { themeScript } from '../lib/theme';

config.autoAddCss = false;

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', axes: ['opsz', 'SOFT'] });
const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

const description = `${profile.role}. ${profile.headline.join(' · ')}. Based in ${profile.location}.`;

export const metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: profile.name, template: `%s · ${profile.name}` },
  description,
  openGraph: {
    type: 'profile',
    title: profile.name,
    description,
    url: '/',
    siteName: profile.name,
    locale: 'en_GB',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3eee4' },
    { media: '(prefers-color-scheme: dark)', color: '#121517' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${fraunces.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <head>
        { }
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <CommandPalette />
      </body>
    </html>
  );
}
