import FieldShell from './FieldShell.jsx';

export default function Field({ id, label, hint, error, type = 'text', ...props }) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      {(control) => <input type={type} {...props} {...control} />}
    </FieldShell>
  );
}
