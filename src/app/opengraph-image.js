import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { profile } from '../data/profile';

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// next/og can't use next/font, so the site's font is loaded from static files. The
// ExtraBold is the 96pt optical size, which the site's .display headings use.
const font = (file) => readFile(join(process.cwd(), 'src/assets/fonts', file));
const [regular, bold, display] = await Promise.all([
  font('BricolageGrotesque-Regular.ttf'),
  font('BricolageGrotesque-Bold.ttf'),
  font('BricolageGrotesque-ExtraBold-96pt.ttf'),
]);

// The light theme's colours, from globals.css.
const paper = '#ffffff';
const paperRaised = '#f4f4f5';
const ink = '#111113';
const muted = '#6b6b73';

const [rolePart, companyPart] = profile.role.split(' at ');

// Laid out like the homepage hero: the logo top left, then the name, role and headline.
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: paper,
        color: ink,
        fontFamily: 'Bricolage Grotesque',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: 40,
          width: 80,
          height: 80,
          borderRadius: 18,
          background: ink,
          display: 'flex',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: 6,
            bottom: -6,
            fontSize: 46,
            fontWeight: 800,
            letterSpacing: -1.4,
            lineHeight: 1,
            color: paper,
          }}
        >
          JS
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          paddingTop: 40,
        }}
      >
        <div style={{ display: 'flex', fontSize: 150, fontWeight: 800, letterSpacing: -5.25, lineHeight: 0.88 }}>
          {profile.name}
        </div>
        <div style={{ display: 'flex', marginTop: 44, fontSize: 38 }}>
          <span style={{ fontWeight: 700 }}>{rolePart}</span>
          {companyPart && <span style={{ margin: '0 10px' }}>at</span>}
          {companyPart && <span style={{ fontWeight: 700 }}>{companyPart}</span>}
          <span style={{ marginLeft: 10 }}>{`· ${profile.location}`}</span>
        </div>
        <div style={{ display: 'flex', marginTop: 14, fontSize: 30, color: muted }}>{profile.headline.join(' · ')}</div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          padding: '26px 0',
          background: paperRaised,
          fontSize: 26,
          color: muted,
        }}
      >
        {new URL(profile.siteUrl).host.replace(/^www\./, '')}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Bricolage Grotesque', data: regular, weight: 400, style: 'normal' },
        { name: 'Bricolage Grotesque', data: bold, weight: 700, style: 'normal' },
        { name: 'Bricolage Grotesque', data: display, weight: 800, style: 'normal' },
      ],
    },
  );
}
