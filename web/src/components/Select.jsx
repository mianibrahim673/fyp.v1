import FieldShell from './FieldShell.jsx';

// options: [{ value, label }]
export default function Select({ id, label, hint, error, options = [], placeholder, ...props }) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      {(control) => (
        <select {...props} {...control}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </FieldShell>
  );
}
