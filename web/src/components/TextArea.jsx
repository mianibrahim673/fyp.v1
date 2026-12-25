import FieldShell from './FieldShell.jsx';

export default function TextArea({ id, label, hint, error, rows = 4, ...props }) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      {(control) => <textarea rows={rows} {...props} {...control} />}
    </FieldShell>
  );
}
