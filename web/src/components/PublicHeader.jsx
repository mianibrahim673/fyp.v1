import { Link } from 'react-router-dom';
import { PRODUCT_NAME } from '../config/brand.js';

// Children appear on the right, for example the login and sign-up buttons.
export default function PublicHeader({ children }) {
  return (
    <header className="public-header">
      <Link to="/" className="brand">
        {PRODUCT_NAME}
      </Link>
      {children && <div className="header-actions">{children}</div>}
    </header>
  );
}
