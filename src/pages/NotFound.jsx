import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("404");
  return (
    <PageShell footer={false}>
      <section className="section not-found">
        <span className="eyebrow">✦ SIGNAL LOST</span>
        <h1>404</h1>
        <p>This region of space is uncharted.</p>
        <Link to="/" className="btn btn-primary">
          Return to Earth <span>↗</span>
        </Link>
      </section>
    </PageShell>
  );
}
