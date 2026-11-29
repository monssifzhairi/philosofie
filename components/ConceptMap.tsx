"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MAP_EDGES, MAP_NODES } from "@/lib/content/map";
import { PHILOSOPHERS } from "@/lib/content/philosophers";

const NAMES: Record<string, string> = Object.fromEntries(
  PHILOSOPHERS.map((p) => [p.slug, p.name]),
);

export default function ConceptMap() {
  const [activeId, setActiveId] = useState("desire");
  const active = useMemo(
    () => MAP_NODES.find((node) => node.id === activeId) ?? MAP_NODES[0]!,
    [activeId],
  );

  const isEdgeActive = (from: string, to: string) =>
    from === active.id || to === active.id;

  return (
    <div className="map-shell">
      <div className="map-stage">
        <svg viewBox="0 0 800 700" role="group" aria-label="خريطة مفاهيم الرغبة">
          <defs>
            <radialGradient id="map-glow" cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#c9a862" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#c9a862" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="800" height="700" fill="url(#map-glow)" />

          {MAP_EDGES.map((edge) => {
            const from = MAP_NODES.find((node) => node.id === edge.from);
            const to = MAP_NODES.find((node) => node.id === edge.to);
            if (!from || !to) return null;
            return (
              <line
                key={`${edge.from}-${edge.to}`}
                className="map-link"
                data-active={isEdgeActive(edge.from, edge.to)}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
              />
            );
          })}

          {MAP_NODES.map((node) => {
            const isActive = node.id === active.id;
            return (
              <g
                key={node.id}
                className={`map-node${node.core ? " map-node--core" : ""}`}
                data-active={isActive}
                role="button"
                tabIndex={0}
                aria-label={`${node.term} — ${node.summary}`}
                onClick={() => setActiveId(node.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveId(node.id);
                  }
                }}
              >
                <circle cx={node.x} cy={node.y} r={node.r} />
                <text x={node.x} y={node.y}>
                  {node.term}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="map-panel">
        <div>
          <p className="map-panel__eyebrow">مفهوم مختار</p>
          <h3 className="map-panel__title">{active.term}</h3>
          <p className="map-panel__orig">{active.orig}</p>
        </div>
        <p className="map-panel__text">{active.summary}</p>

        <div>
          <p className="map-panel__eyebrow" style={{ marginBottom: "0.5rem" }}>
            فلاسفة
          </p>
          <div className="map-panel__links">
            {active.philosophers.map((slug) => (
              <Link key={slug} href={`/philosophers/${slug}`} className="tag">
                {NAMES[slug] ?? slug}
              </Link>
            ))}
          </div>
        </div>

        <div className="map-panel__philosophers">
          <p className="map-panel__eyebrow">مفاهيم متصلة</p>
          {active.related.map((id) => {
            const node = MAP_NODES.find((item) => item.id === id);
            if (!node) return null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveId(id)}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: "1rem",
                  fontSize: "var(--text-caption)",
                  color: "var(--muted)",
                  padding: "0.35rem 0",
                  borderBottom: "1px solid var(--line-soft)",
                  textAlign: "start",
                }}
              >
                <span style={{ color: "var(--ivory-dim)" }}>{node.term}</span>
                <span aria-hidden="true">←</span>
              </button>
            );
          })}
          <Link
            href={`/glossary#${active.glossary}`}
            className="text-link"
            style={{ marginTop: "0.9rem" }}
          >
            <span>التعريف الكامل في المعجم</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
