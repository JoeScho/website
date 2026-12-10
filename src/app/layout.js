import { Bricolage_Grotesque } from 'next/font/google';
import './globals.css';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import CommandPalette from '../components/CommandPalette';
import Controls from '../components/Controls';
import Footer from '../components/Footer';
import HomeLogo from '../components/HomeLogo';
import ScrollButton from '../components/ScrollButton';
import TopBar from '../components/TopBar';
import { profile } from '../data/profile';
import { themeScript } from '../lib/theme';

config.autoAddCss = false;

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', axes: ['opsz', 'wdth'] });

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
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0e0e10' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" suppressHydrationWarning className={bricolage.variable}>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed inline script that sets the theme before paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <TopBar />
        <HomeLogo />
        <Controls />
        <main id="main">{children}</main>
        <Footer />
        <ScrollButton />
        <CommandPalette />
      </body>
    </html>
  );
}
