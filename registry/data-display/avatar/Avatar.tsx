import './avatar.css';

type Status = 'online' | 'away' | 'busy' | 'offline';

interface Props {
  name: string;
  /** Photo URL. Without one, the initials are shown. */
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: Status;
}

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

export function Avatar({ name, src, size = 'md', status }: Props) {
  return (
    <span
      className={`cy-avatar ${size === 'md' ? '' : `cy-avatar--${size}`}`.trim()}
      data-status={status}
      role='img'
      aria-label={status ? `${name}, ${status}` : name}
    >
      <span className='cy-avatar__frame'>
        {src ? <img src={src} alt='' /> : <span className='cy-avatar__initials'>{initialsOf(name)}</span>}
      </span>
    </span>
  );
}
