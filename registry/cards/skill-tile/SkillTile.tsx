import type { CSSProperties, ReactNode } from 'react';
import './skill-tile.css';

type AccentStyle = CSSProperties & { '--cy-hud'?: string };

interface Props {
  label: string;
  /** Icon, e.g. an inline SVG with aria-hidden="true". */
  icon: ReactNode;
  /** Any CSS colour; defaults to cyan. */
  accent?: string;
}

/** Render inside <ul className="cy-skill-grid">. */
export function SkillTile({ label, icon, accent }: Props) {
  const style: AccentStyle = accent ? { '--cy-hud': accent } : {};

  return (
    <li className='cy-skill-tile' style={style}>
      {icon}
      <span>{label}</span>
    </li>
  );
}
