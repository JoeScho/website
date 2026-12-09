import { ImageResponse } from 'next/og';
import { profile } from '../data/profile';

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: '#ffffff',
        color: '#111113',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          right: -160,
          top: -160,
          width: 560,
          height: 560,
          borderRadius: 9999,
          background: 'rgba(31,75,255,0.08)',
          display: 'flex',
        }}
      />
      <div
        style={{
          display: 'flex',
          fontSize: 24,
          letterSpacing: 6,
          textTransform: 'uppercase',
          color: '#6b6b73',
        }}
      >
        {profile.location}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            fontSize: 150,
            letterSpacing: -6,
            lineHeight: 1,
          }}
        >
          {profile.name}
          <div
            style={{
              display: 'flex',
              width: 26,
              height: 26,
              borderRadius: 9999,
              background: '#1f4bff',
              marginLeft: 10,
              marginBottom: 22,
            }}
          />
        </div>
        <div style={{ display: 'flex', fontSize: 40, marginTop: 28 }}>{profile.role}</div>
        <div
          style={{
            display: 'flex',
            fontSize: 26,
            marginTop: 12,
            color: '#6b6b73',
          }}
        >
          {profile.headline.join('  /  ')}
        </div>
      </div>
    </div>,
    size,
  );
}
