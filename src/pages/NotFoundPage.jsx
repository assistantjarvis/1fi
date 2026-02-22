import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="page-not-found" role="main">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/">
        <button className="btn-back" id="btn-go-home" type="button">
          ← Go Back Home
        </button>
      </Link>
    </div>
  );
}

export default NotFoundPage;
