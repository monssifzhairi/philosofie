"use client";

import { useState } from "react";
import { SLIDES } from "@/lib/content/slides";
import PresentationDeck from "./PresentationDeck";
import { PresentIcon } from "./icons";

export default function PresentationLauncher() {
  const [started, setStarted] = useState(false);

  if (started) {
    return <PresentationDeck onExit={() => setStarted(false)} />;
  }

  return (
    <section className="present-cover">
      <div className="present-cover__bg" aria-hidden="true">
        <img src="/images/art/museum-hall.webp" alt="" width={1920} height={1080} />
      </div>
      <div className="present-cover__inner">
        <span className="eyebrow">وضع العرض · Classroom Mode</span>
        <h1 className="present-cover__title">
          درس الرغبة، جاهزًا للفصل
        </h1>
        <p className="present-cover__lede">
          {SLIDES.length} شريحة بتكوين 16:9، خطّ عربي كبير وتباين عالٍ، تنتقل بينها
          بلوحة المفاتيح أو الأزرار. تشمل ملاحظات للمدرّس دون أن تظهر للطلبة.
        </p>
        <div className="present-cover__keys">
          <span className="keycap">
            <kbd>←</kbd> التالي
          </span>
          <span className="keycap">
            <kbd>→</kbd> السابق
          </span>
          <span className="keycap">
            <kbd>F</kbd> ملء الشاشة
          </span>
          <span className="keycap">
            <kbd>N</kbd> الملاحظات
          </span>
          <span className="keycap">
            <kbd>Esc</kbd> خروج
          </span>
        </div>
        <button
          type="button"
          className="btn btn--gold"
          onClick={() => setStarted(true)}
          style={{ marginTop: "0.8rem" }}
        >
          <PresentIcon />
          <span>ابدأ العرض الآن</span>
        </button>
        <p className="present-cover__fine">
          نصيحة تقنية: بعد البدء، اضغط <kbd style={{ border: "1px solid var(--line-strong)", padding: "0 0.3rem" }}>F</kbd>{" "}
          لملء الشاشة. التكوين محسوب ليعرض بالشكل نفسه على 1366×768 و1920×1080.
        </p>
      </div>
    </section>
  );
}
