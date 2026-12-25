import { Link } from "react-router-dom";

function NotFoundPage({ pagesCopy }) {
  const pageCopy = pagesCopy.notFound;

  return (
    <section className="notfound-section">
      <div className="notfound-card">
        <span className="eyebrow eyebrow-coral" style={{ marginBottom: "1rem" }}>
          {pageCopy.eyebrow}
        </span>
        <h1>{pageCopy.title}</h1>
        <p>{pageCopy.body}</p>
        <div className="notfound-actions">
          <Link to="/" className="btn btn-primary btn-sm">
            {pageCopy.homeBtn}
          </Link>
          <Link to="/schemes" className="btn btn-ghost-light btn-sm">
            {pageCopy.schemesBtn}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
