import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';

export default function NotFound() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const missing = (state as { from?: string } | null)?.from;

  return (
    <div className="content not-found">
      <div className="not-found-code">404</div>
      <h1 className="not-found-title">Page not found</h1>
      <p className="text-muted not-found-text">
        {missing ? (
          <>We couldn't find <code>{missing}</code>. </>
        ) : (
          "The page you're looking for doesn't exist. "
        )}
        It may have been moved, or the link may be wrong.
      </p>
      <div className="not-found-actions">
        <button type="button" className="btn btn-light" onClick={() => navigate(-1)}>
          <Icon name="chevronLeft" size={16} /> Go back
        </button>
        <Link to="/dashboard" className="btn btn-primary">
          <Icon name="dashboard" size={16} /> Back to dashboard
        </Link>
      </div>
    </div>
  );
}
