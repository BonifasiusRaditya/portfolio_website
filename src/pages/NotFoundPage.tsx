import Icon from "../components/Icon";
import Link from "../components/Link";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFoundPage() {
  const headingRef = usePageMeta("Not found");

  return (
    <section className="page container not-found">
      <p className="section-label">§ 404 — Lost in the timeline</p>
      <h1 className="page-title" ref={headingRef} tabIndex={-1}>
        This branch <em>doesn't exist.</em>
      </h1>
      <p className="page-lede">The page you're looking for was pruned, moved, or never grew here.</p>
      <Link to="/" className="btn btn--primary">
        <Icon name="arrow_back" />
        Back to home
      </Link>
    </section>
  );
}
