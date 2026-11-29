"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  COMPARISON_AXES,
  COMPARISON_PROFILES,
  type Stance,
} from "@/lib/content/comparisons";
import type { AxisSlug } from "@/lib/content/types";

export default function ComparisonLab() {
  const [leftSlug, setLeftSlug] = useState("plato");
  const [rightSlug, setRightSlug] = useState("aristotle");
  const [axis, setAxis] = useState<AxisSlug>("need");

  const left = COMPARISON_PROFILES.find((p) => p.slug === leftSlug) ?? COMPARISON_PROFILES[0]!;
  const right =
    COMPARISON_PROFILES.find((p) => p.slug === rightSlug) ?? COMPARISON_PROFILES[1]!;

  const axisLabel = useMemo(
    () => COMPARISON_AXES.find((item) => item.slug === axis)?.label ?? "",
    [axis],
  );

  const renderColumn = (
    profile: typeof left,
    stance: Stance | null,
    side: "left" | "right",
  ) => (
    <div className="compare-col">
      <div className="compare-col__head">
        <img
          src={profile.portrait}
          alt={`صورة ${profile.name}`}
          width={54}
          height={68}
          loading="lazy"
        />
        <div>
          <p className="compare-col__name">{profile.name}</p>
          <p className="compare-col__meta">{profile.dates}</p>
        </div>
      </div>

      {stance ? (
        <>
          <p className="compare-col__label">الموقف</p>
          <p>{stance.summary}</p>
          <p className="compare-col__label">الحجّة</p>
          <p className="muted">{stance.argument}</p>
          <p className="compare-col__label">الحدّ / النقد</p>
          <p className="muted">{stance.limit}</p>
        </>
      ) : (
        <p className="muted">
          لم يعالج هذا الفيلسوف هذا السؤال مباشرة في النصوص التي بين أيدينا.
          يمكن بدل ذلك مقارنة موقفه العام من الرغبة عبر صفحته.
        </p>
      )}

      <Link
        href={`/philosophers/${profile.slug}`}
        className="text-link"
        style={{ marginTop: "0.5rem" }}
        aria-label={`صفحة ${profile.name}${side === "left" ? " (العمود الأول)" : " (العمود الثاني)"}`}
      >
        <span>ملف {profile.name}</span>
      </Link>
    </div>
  );

  return (
    <div className="compare-lab">
      <div className="compare-lab__controls">
        <div className="field">
          <label htmlFor="compare-left">الفيلسوف الأول</label>
          <select
            id="compare-left"
            className="select"
            value={leftSlug}
            onChange={(event) => setLeftSlug(event.target.value)}
          >
            {COMPARISON_PROFILES.map((profile) => (
              <option key={profile.slug} value={profile.slug}>
                {profile.name} — {profile.dates}
              </option>
            ))}
          </select>
        </div>
        <p className="compare-lab__vs" aria-hidden="true">
          ↔
        </p>
        <div className="field">
          <label htmlFor="compare-right">الفيلسوف الثاني</label>
          <select
            id="compare-right"
            className="select"
            value={rightSlug}
            onChange={(event) => setRightSlug(event.target.value)}
          >
            {COMPARISON_PROFILES.map((profile) => (
              <option key={profile.slug} value={profile.slug}>
                {profile.name} — {profile.dates}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="compare-lab__tabs" role="tablist" aria-label="اختر المحور">
        {COMPARISON_AXES.map((item) => (
          <button
            key={item.slug}
            type="button"
            role="tab"
            aria-selected={axis === item.slug}
            className="filter-chip"
            data-active={axis === item.slug}
            onClick={() => setAxis(item.slug)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="compare-lab__grid" key={`${leftSlug}-${rightSlug}-${axis}`}>
        {renderColumn(left, left.stances[axis], "left")}
        {renderColumn(right, right.stances[axis], "right")}
      </div>

      <p className="small text-muted">
        المقارنة محدودة بما قاله كل فيلسوف فعلًا عن هذا السؤال؛ وحيث لا يوجد
        موقف مباشر، نذكر ذلك بدل أن نختلق موقفًا. المحور الحالي:{" "}
        <span className="text-gold">{axisLabel}</span>.
      </p>
    </div>
  );
}
