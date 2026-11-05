import './segmented-control.css';

interface Option {
  value: string;
  label: string;
}

interface Props {
  /** Accessible name for the group. */
  label: string;
  name: string;
  options: Option[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export function SegmentedControl({ label, name, options, value, defaultValue, onChange }: Props) {
  return (
    <fieldset className='cy-segmented'>
      <legend className='cy-sr-only'>{label}</legend>
      {options.map((option) => (
        <label key={option.value}>
          <input
            type='radio'
            name={name}
            value={option.value}
            checked={value === undefined ? undefined : value === option.value}
            defaultChecked={value === undefined ? defaultValue === option.value : undefined}
            onChange={() => onChange?.(option.value)}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
