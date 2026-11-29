import { Link } from 'react-router-dom';
export function NotFound() {
  return (
    <div className="container narrow center page-pad">
      <div className="big-emoji">🤔</div>
      <h1>Pagina nu există</h1>
      <p className="muted">Poate ai urmat un link greșit.</p>
      <Link to="/" className="btn btn-primary">Înapoi acasă</Link>
    </div>
  );
}
