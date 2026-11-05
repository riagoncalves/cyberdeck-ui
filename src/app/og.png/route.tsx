import { ImageResponse } from 'next/og';
import { iconDataUri, loadGoogleFont } from '@/lib/og';
import { componentCount, getCategories } from '@/lib/registry';
import { OG_IMAGE } from '@/lib/seo';
import { SITE } from '@/lib/site';

// Exported as out/og.png: a real .png file, so every host serves it as image/png.
export const dynamic = 'force-static';

const CYAN = '#00f0ff';
const PINK = '#ff2a6d';
const YELLOW = '#fcee0a';

export async function GET() {
  const [display, mono] = await Promise.all([loadGoogleFont('Orbitron', 900), loadGoogleFont('Share+Tech+Mono', 400)]);
  const fonts = [
    ...(display ? [{ name: 'Orbitron', data: display, weight: 900 as const, style: 'normal' as const }] : []),
    ...(mono ? [{ name: 'Share Tech Mono', data: mono, weight: 400 as const, style: 'normal' as const }] : []),
  ];
  const chips = [`${componentCount()} components`, `${getCategories().length} categories`, 'HTML + CSS', 'React + TypeScript'];

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          padding: '64px 72px',
          background: '#07050d',
          backgroundImage:
            'radial-gradient(circle at 80% 0%, rgba(185,103,255,0.28), transparent 55%), radial-gradient(circle at 0% 100%, rgba(0,240,255,0.18), transparent 50%)',
          color: '#e5e7eb',
          fontFamily: 'Share Tech Mono',
          borderBottom: `8px solid ${PINK}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <img src={iconDataUri()} width={88} height={88} alt='' />
          <span style={{ color: PINK, fontSize: 30, letterSpacing: 6 }}>{'// COPY. PASTE. JACK IN.'}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <span
            style={{
              fontFamily: 'Orbitron',
              fontSize: 112,
              fontWeight: 900,
              letterSpacing: 4,
              color: '#ffffff',
              textShadow: `5px 0 0 ${PINK}, -5px 0 0 ${CYAN}, 0 0 40px rgba(0,240,255,0.6)`,
            }}
          >
            CYBERDECK UI
          </span>
          <span style={{ fontSize: 29, color: '#9ca3af' }}>{SITE.tagline}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
          {chips.map((chip, index) => (
            <span
              key={chip}
              style={{
                display: 'flex',
                flexShrink: 0,
                whiteSpace: 'nowrap',
                padding: '12px 22px',
                border: `2px solid ${index === 0 ? YELLOW : CYAN}`,
                color: index === 0 ? YELLOW : CYAN,
                fontSize: 24,
                letterSpacing: 2,
              }}
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    ),
    { width: OG_IMAGE.width, height: OG_IMAGE.height, fonts },
  );
}
