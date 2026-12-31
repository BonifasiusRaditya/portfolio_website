import { lazy, Suspense, useEffect, type ReactNode } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import { usePath } from "./lib/router";
import { isOnePagePath } from "./lib/sections";

const JournalPostPage = lazy(() => import("./pages/JournalPostPage"));

function renderRoute(path: string): ReactNode {
  if (isOnePagePath(path)) return <HomePage path={path} />;
  const post = /^\/journal\/([\w-]+)$/.exec(path);
  if (post) return <JournalPostPage slug={post[1]} />;
  return <NotFoundPage />;
}

export default function App() {
  const path = usePath();
  const onePage = isOnePagePath(path);

  // The one-page layout scrolls to its own sections; other routes start at the top.
  useEffect(() => {
    if (!onePage) window.scrollTo({ top: 0, behavior: "instant" });
  }, [path, onePage]);

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="page-loading" role="status" aria-label="Loading page" />}>
          <div key={onePage ? "/" : path} className="page-transition">
            {renderRoute(path)}
          </div>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
