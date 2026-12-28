import { ArrowLeft, Atom } from "lucide-react";
import { useEffect } from "react";

// Hosting answers unknown paths with HTTP 404 while still serving the app.
const routeBase =
  import.meta.env.BASE_URL === "./"
    ? ""
    : import.meta.env.BASE_URL.replace(/\/$/, "");
const NOT_FOUND_PATH = `${routeBase}/404`;
const HOME_HREF = `${routeBase}/`;

// Render for unknown routes and for items the server confirmed missing (e.g. `/page/:id`).
// The redirect is irreversible: never render while loading, on other errors, or before auth resolves.
export default function NotFound() {
  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    // Full-page navigation: a client-side route change sends no request, so no 404 status.
    if (window.location.pathname.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }

    return () => robots.remove();
  }, []);

  return (
    <div className="notfound" dir="rtl">
      <section className="notfound-card">
        <div className="notfound-mark" aria-hidden="true">
          <Atom size={30} strokeWidth={1.5} />
        </div>
        <span className="notfound-code">404</span>
        <h1>الصفحة مش موجودة</h1>
        <p>
          يمكن اللينك قديم أو فيه حرف غلط. ارجع للصفحة الرئيسية واختار صفك من
          هناك.
        </p>
        <div className="notfound-actions">
          <a className="notfound-home" href={HOME_HREF}>
            رجّعني للصفحة الرئيسية
            <ArrowLeft size={17} />
          </a>
        </div>
        <p className="notfound-hint">مستر محمد حامد — فيزياء الثانوية العامة</p>
      </section>
    </div>
  );
}
