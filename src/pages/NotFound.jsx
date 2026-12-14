import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page container-sm center">
      <h1 className="page-heading dark">Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn-pill">
        Back to Home
      </Link>
    </div>
  );
}
