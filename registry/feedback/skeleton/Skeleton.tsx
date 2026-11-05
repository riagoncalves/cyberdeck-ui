import type { CSSProperties, ReactNode } from 'react';
import './skeleton.css';

type SkeletonStyle = CSSProperties & { '--cy-skeleton-width'?: string; '--cy-skeleton-height'?: string };

interface SkeletonProps {
  /** Any CSS width, e.g. "60%" or "8rem". */
  width?: string;
  height?: string;
  /** block: a square with cut corners, for avatars and thumbnails. */
  shape?: 'line' | 'block';
}

export function Skeleton({ width, height, shape = 'line' }: SkeletonProps) {
  const style: SkeletonStyle = { '--cy-skeleton-width': width, '--cy-skeleton-height': height };
  return <span className={`cy-skeleton ${shape === 'block' ? 'cy-skeleton--block' : ''}`.trim()} style={style} aria-hidden='true' />;
}

interface GroupProps {
  /** Announced to screen readers while loading. */
  label: string;
  children: ReactNode;
}

export function SkeletonGroup({ label, children }: GroupProps) {
  return (
    <div className='cy-skeleton-group' role='status' aria-label={label}>
      {children}
    </div>
  );
}
