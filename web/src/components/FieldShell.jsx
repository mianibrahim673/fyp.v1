import { useId } from 'react';

// Shared label, hint and error text for Field, Select and TextArea.
export default function FieldShell({ id, label, hint, error, children }) {
  const generatedId = useId();
  const controlId = id || generatedId;
  const messageId = `${controlId}-message`;
  const message = error || hint;

  return (
    <div className="field">
      <label htmlFor={controlId}>{label}</label>
      {children({
        id: controlId,
        className: 'control',
        'aria-invalid': error ? true : undefined,
        'aria-describedby': message ? messageId : undefined,
      })}
      {message && (
        <p id={messageId} className={error ? 'field-error' : 'field-hint'}>
          {message}
        </p>
      )}
    </div>
  );
}
