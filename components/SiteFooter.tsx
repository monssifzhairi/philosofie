import Link from "next/link";
import { PRIMARY_NAV } from "@/lib/content/site";
import { ArrowUpIcon } from "./icons";

const EXPLORE = PRIMARY_NAV.filter((item) =>
  ["/intro", "/problem", "/axis/need", "/axis/will", "/axis/happiness", "/conclusion"].includes(
    item.href,
  ),
);

const LIBRARY = PRIMARY_NAV.filter((item) =>
  ["/philosophers", "/comparisons", "/map", "/glossary", "/references"].includes(item.href),
);

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__top">
          <div>
            <span className="eyebrow">الرغبة · The Desire</span>
            <p className="site-footer__title" style={{ marginTop: "1rem" }}>
              متحف فلسفي رقمي عن سؤال لا ينتهي.
            </p>
            <p className="site-footer__lede">
              مشروع تعليمي يقدّم درس الرغبة في الفلسفة بوصفه تجربة فكرية وبصرية:
              ثلاثة محاور، تسعة فلاسفة، معجم، ووضع عرض للفصل.
            </p>
          </div>

          <nav aria-label="أقسام المعرض">
            <h3>الرحلة</h3>
            <div className="footer-links">
              {EXPLORE.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.title}
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label="المكتبة والأدوات">
            <h3>المكتبة</h3>
            <div className="footer-links">
              {LIBRARY.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.title}
                </Link>
              ))}
              <Link href="/presentation">وضع العرض</Link>
            </div>
          </nav>
        </div>

        <div className="site-footer__mark">
          <div className="site-footer__word" aria-hidden="true">
            الرغبة
          </div>
          <div className="site-footer__legal">
            <span>مشروع تعليمي — درس الرغبة</span>
            <span>النسخة 1.0</span>
            <span>العربية · RTL</span>
            <Link
              href="/references"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
            >
              المراجع
              <ArrowUpIcon style={{ width: "0.9rem", height: "0.9rem" }} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
