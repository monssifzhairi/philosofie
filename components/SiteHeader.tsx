"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { HEADER_NAV, PRIMARY_NAV } from "@/lib/content/site";
import { CloseIcon, MenuIcon, PresentIcon } from "./icons";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const menu = menuRef.current;
      if (!menu) return;
      const focusables = menu.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const timer = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>(".menu__close")?.focus();
    }, 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
      triggerRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const isActive = useCallback(
    (href: string) => {
      if (href === "/") return pathname === "/";
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname],
  );

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="shell site-header__inner">
          <Link href="/" className="brand" aria-label="الرغبة — الصفحة الرئيسية">
            <span className="brand__ar">الرغبة</span>
            <span className="brand__en">The Desire</span>
          </Link>

          <nav className="header-nav" aria-label="التنقل الرئيسي">
            {HEADER_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="header-nav__link"
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link
              href="/presentation"
              className="header-actions__present"
              aria-label="وضع العرض للصف"
            >
              <PresentIcon />
              <span>وضع العرض</span>
            </Link>
            <button
              type="button"
              className="menu-toggle"
              ref={triggerRef}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              <span className="menu-toggle__bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="menu-toggle__label">الفهرس</span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          className="menu"
          id="site-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="فهرس المتحف"
        >
          <div className="menu__bg" aria-hidden="true">
            <img
              src="/images/art/museum-hall.webp"
              alt=""
              width={1920}
              height={1080}
              loading="eager"
            />
          </div>

          <div className="shell menu__inner">
            <div className="menu__top">
              <span className="eyebrow">فهرس المعرض · Index</span>
              <button
                type="button"
                className="menu__close"
                onClick={() => setOpen(false)}
              >
                <CloseIcon />
                إغلاق
              </button>
            </div>

            <div className="menu__body">
              <nav aria-label="كل أقسام المتحف">
                <ul className="menu__list">
                  {PRIMARY_NAV.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="menu__link"
                        aria-current={isActive(item.href) ? "page" : undefined}
                      >
                        <span className="menu__num">{item.num}</span>
                        <span className="menu__title">{item.title}</span>
                        <span className="menu__en">{item.latin}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <aside className="menu__aside">
                <div>
                  <span className="eyebrow eyebrow--ar">صورة من المعرض</span>
                  <h2>الرغبة ليست سؤالًا عن الأشياء، بل عن الإنسان.</h2>
                </div>
                <p>
                  متحف فلسفي رقمي يعرض درس الرغبة في ثلاثة محاور، مع مكتبة
                  فلاسفة ومعجم ومقارنات ووضع عرض جاهز للفصل.
                </p>
                <Link href="/presentation" className="btn btn--gold">
                  <span>ابدأ العرض</span>
                  <PresentIcon className="btn__arrow" />
                </Link>
                <div className="menu__foot" style={{ borderTop: 0, paddingTop: 0 }}>
                  <span>العربية · RTL</span>
                  <span>٢٠٢٦</span>
                </div>
              </aside>
            </div>

            <div className="menu__foot">
              <span>«الرغبة» — متحف فلسفي رقمي</span>
              <Link href="/references">المراجع والمصادر</Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
