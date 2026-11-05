import 'server-only';
import fs from 'node:fs';
import path from 'node:path';

/** The favicon as a data URI, for images generated with next/og. */
export const iconDataUri = (): string =>
  `data:image/svg+xml;base64,${fs.readFileSync(path.join(process.cwd(), 'src/app/icon.svg')).toString('base64')}`;

/**
 * A Google Font as TrueType, for next/og (which can't read woff2).
 * Returns undefined when offline, so the image falls back to the default font instead of failing the build.
 */
export const loadGoogleFont = async (family: string, weight: number): Promise<ArrayBuffer | undefined> => {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : undefined;
  } catch {
    return undefined;
  }
};
