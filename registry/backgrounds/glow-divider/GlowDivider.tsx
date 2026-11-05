import './glow-divider.css';

export function GlowDivider({ label }: { label?: string }) {
  return (
    <div className='cy-divider' role='separator'>
      <span />
      {label ? <b>{label}</b> : <i />}
      <span />
    </div>
  );
}
