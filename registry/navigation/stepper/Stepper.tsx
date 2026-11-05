import './stepper.css';

interface Props {
  steps: string[];
  /** Zero-based index of the current step. Earlier steps show as completed. */
  current: number;
  label?: string;
}

export function Stepper({ steps, current, label = 'Progress' }: Props) {
  return (
    <nav aria-label={label}>
      <ol className='cy-stepper'>
        {steps.map((step, index) => {
          const state = index < current ? 'complete' : index === current ? 'current' : undefined;
          return (
            <li key={step} className='cy-stepper__step' data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
              <span className='cy-stepper__marker' aria-hidden='true' />
              <span className='cy-stepper__label'>
                {step}
                {state === 'complete' && <span className='cy-stepper__sr'> (completed)</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
