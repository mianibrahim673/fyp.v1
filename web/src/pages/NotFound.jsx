import Button from '../components/Button.jsx';
import PublicHeader from '../components/PublicHeader.jsx';

export default function NotFound() {
  return (
    <>
      <PublicHeader />
      <main className="page">
        <h1>Page not found</h1>
        <p className="muted">This address does not match any page.</p>
        <Button to="/">Go to home page</Button>
      </main>
    </>
  );
}
