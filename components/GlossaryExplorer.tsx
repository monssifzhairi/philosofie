"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  GLOSSARY,
  GLOSSARY_BY_ID,
  GLOSSARY_CATEGORIES,
  type GlossaryCategory,
} from "@/lib/content/glossary";
import { PHILOSOPHERS } from "@/lib/content/philosophers";
import { SearchIcon } from "./icons";

const NAMES: Record<string, string> = Object.fromEntries(
  PHILOSOPHERS.map((p) => [p.slug, p.name]),
);

export default function GlossaryExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GlossaryCategory | "الكل">("الكل");

  const filtered = useMemo(() => {
    const q = query.trim();
    return GLOSSARY.filter((term) => {
      const inCategory = category === "الكل" || term.category === category;
      const inQuery =
        q.length === 0 ||
        term.term.includes(q) ||
        term.orig.toLowerCase().includes(q.toLowerCase()) ||
        term.en.toLowerCase().includes(q.toLowerCase()) ||
        term.definition.includes(q);
      return inCategory && inQuery;
    });
  }, [query, category]);

  return (
    <>
      <div className="glossary-toolbar">
        <div className="search-field">
          <SearchIcon />
          <label htmlFor="glossary-search" className="sr-only">
            ابحث في المعجم
          </label>
          <input
            id="glossary-search"
            type="search"
            placeholder="ابحث بمصطلح عربي أو لاتيني…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
        </div>
        <div className="filter-row" role="group" aria-label="تصفية حسب الفئة">
          <button
            type="button"
            className="filter-chip"
            data-active={category === "الكل"}
            onClick={() => setCategory("الكل")}
          >
            الكل
          </button>
          {GLOSSARY_CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              className="filter-chip"
              data-active={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="small text-muted" style={{ marginTop: "1rem" }} aria-live="polite">
        {filtered.length} مصطلحًا من أصل {GLOSSARY.length}.
      </p>

      {filtered.length === 0 ? (
        <p className="glossary-empty">
          لا توجد مصطلحات مطابقة. جرّب كلمة أخرى، أو امسح التصفية.
        </p>
      ) : (
        <div className="glossary-grid">
          {filtered.map((term) => (
            <article className="glossary-item" id={term.id} key={term.id}>
              <div className="glossary-item__head">
                <h2 className="glossary-item__term">{term.term}</h2>
                <span className="glossary-item__orig">{term.orig}</span>
                <span className="glossary-item__en">{term.en}</span>
              </div>
              <p>{term.definition}</p>
              {term.philosophers.length > 0 ? (
                <div className="glossary-item__links">
                  {term.philosophers.map((slug) => (
                    <Link key={slug} href={`/philosophers/${slug}`} className="tag">
                      {NAMES[slug] ?? slug}
                    </Link>
                  ))}
                </div>
              ) : null}
              {term.related.length > 0 ? (
                <p className="small" style={{ color: "var(--muted-deep)" }}>
                  مفاهيم متصلة:{" "}
                  {term.related.map((id, index) => {
                    const related = GLOSSARY_BY_ID[id];
                    if (!related) return null;
                    return (
                      <span key={id}>
                        <a
                          href={`#${related.id}`}
                          style={{ borderBottom: "1px solid var(--line-strong)" }}
                        >
                          {related.term}
                        </a>
                        {index < term.related.length - 1 ? " · " : ""}
                      </span>
                    );
                  })}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
