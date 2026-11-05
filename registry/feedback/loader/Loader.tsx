import './loader.css';

export function Loader({ label = 'Loading' }: { label?: string }) {
  return (
    <div className='cy-loader' role='status'>
      <span className='cy-loader__bars' aria-hidden='true'><i /><i /><i /><i /><i /></span>
      <span className='cy-loader__text'>{label}</span>
    </div>
  );
}
