import { ImageResponse } from 'next/og';
import { iconDataUri } from '@/lib/og';
import { SITE } from '@/lib/site';

// Exported as out/apple-touch-icon.png, the path iOS also requests by default.
export const dynamic = 'force-static';

// iOS home screen icon: the SVG favicon on a solid background (iOS doesn't allow transparency).
export function GET() {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', background: SITE.themeColor }}>
        <img src={iconDataUri()} width={144} height={144} alt='' />
      </div>
    ),
    { width: 180, height: 180 },
  );
}
