import { Link } from 'react-router-dom';

// variant: primary, secondary, text or danger. Pass "to" for a link that looks like a button.
export default function Button({ variant = 'primary', to, type = 'button', className = '', ...props }) {
  const classes = `button button-${variant} ${className}`.trim();

  if (to) {
    return <Link to={to} className={classes} {...props} />;
  }

  return <button type={type} className={classes} {...props} />;
}
