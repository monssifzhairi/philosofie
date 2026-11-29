"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { SLIDES, type Slide } from "@/lib/content/slides";
import {
  ChevronLeft,
  ChevronRight,
  CloseIcon,
  FullscreenIcon,
} from "./icons";

function SlideBody({ slide, index }: { slide: Slide; index: number }) {
  switch (slide.kind) {
    case "title":
      return (
        <>
          <div className="deck__bg" aria-hidden="true">
            <img src={slide.image} alt="" width={2200} height={1238} />
          </div>
          <span className="deck__eyebrow">{slide.eyebrow}</span>
          <h1 className="deck__title deck__title--mega">{slide.title}</h1>
          <p className="deck__eyebrow" style={{ letterSpacing: "0.42em", fontSize: "1.5cqw" }}>
            {slide.latin}
          </p>
          <p className="deck__text deck__text--lead" style={{ marginTop: "1cqw" }}>
            {slide.text}
          </p>
        </>
      );
    case "statement":
      return (
        <>
          <span className="deck__eyebrow">{slide.eyebrow}</span>
          <h2 className="deck__title">{slide.title}</h2>
          <p className="deck__text deck__text--lead">{slide.text}</p>
          {slide.question ? <p className="deck__question">{slide.question}</p> : null}
        </>
      );
    case "axes":
      return (
        <>
          <span className="deck__eyebrow">{slide.eyebrow}</span>
          <h2 className="deck__title deck__title--lg">{slide.title}</h2>
          <div className="deck__cols">
            {slide.columns.map((column) => (
              <div className="deck__col" key={column.num}>
                <span className="deck__col-num">{column.num}</span>
                <h3>{column.title}</h3>
                <p>{column.question}</p>
              </div>
            ))}
          </div>
        </>
      );
    case "quote":
      return (
        <div className="deck__split">
          <div>
            <span className="deck__eyebrow">{slide.eyebrow}</span>
            <blockquote className="deck__quote">«{slide.quote}»</blockquote>
            <p className="deck__source">{slide.source}</p>
            {slide.note ? (
              <p className="deck__text" style={{ marginTop: "2cqw" }}>
                {slide.note}
              </p>
            ) : null}
          </div>
          <figure className="deck__portrait">
            <img src={slide.portrait} alt={`صورة ${slide.who}`} width={1000} height={1250} />
            <figcaption>{slide.who}</figcaption>
          </figure>
        </div>
      );
    case "list":
      return (
        <>
          <span className="deck__eyebrow">{slide.eyebrow}</span>
          <h2 className="deck__title deck__title--lg">{slide.title}</h2>
          <ul className="deck__list">
            {slide.items.map((item) => (
              <li key={item.label}>
                <b>{item.label}</b>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
          {slide.note ? <p className="deck__source">{slide.note}</p> : null}
        </>
      );
    case "portrait":
      return (
        <div className="deck__split">
          <div>
            <span className="deck__eyebrow">{slide.eyebrow}</span>
            <h2 className="deck__title">{slide.name}</h2>
            <p className="deck__source" style={{ marginBottom: "2cqw" }}>
              {slide.latin} · {slide.dates}
            </p>
            <p className="deck__text deck__text--lead">{slide.text}</p>
            {slide.quote ? <p className="deck__question">{slide.quote}</p> : null}
          </div>
          <figure className="deck__portrait">
            <img src={slide.portrait} alt={`صورة ${slide.name}`} width={1000} height={1250} />
            <figcaption>{slide.name} · {slide.dates}</figcaption>
          </figure>
        </div>
      );
    case "closing":
      return (
        <>
          <span className="deck__eyebrow">خاتمة العرض · السؤال يبقى</span>
          <h2 className="deck__title deck__title--lg">{slide.title}</h2>
          <p className="deck__text deck__text--lead">{slide.text}</p>
          <ul className="deck__list">
            {slide.questions.map((question) => (
              <li key={question}>
                <b>؟</b>
                <span>{question}</span>
              </li>
            ))}
          </ul>
          <div className="deck__footer-line">
            <span>الرغبة · The Desire</span>
            <span>سؤال واحد لا ينتهي</span>
            <span>{String(index + 1).padStart(2, "0")} / {SLIDES.length}</span>
          </div>
        </>
      );
    default:
      return null;
  }
}

export default function PresentationDeck({ onExit }: { onExit: () => void }) {
  const [index, setIndex] = useState(0);
  const [notes, setNotes] = useState(false);
  const [chrome, setChrome] = useState(true);

  const total = SLIDES.length;
  const slide = SLIDES[index];

  const go = useCallback(
    (delta: number) => {
      setIndex((current) => Math.min(total - 1, Math.max(0, current + delta)));
    },
    [total],
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      /* browsers may refuse without a user gesture; ignore */
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowLeft":
        case "PageDown":
        case " ":
        case "Enter":
          event.preventDefault();
          go(1);
          break;
        case "ArrowRight":
        case "PageUp":
          event.preventDefault();
          go(-1);
          break;
        case "Home":
          event.preventDefault();
          setIndex(0);
          break;
        case "End":
          event.preventDefault();
          setIndex(total - 1);
          break;
        case "Escape":
          if (document.fullscreenElement) {
            void document.exitFullscreen();
          } else {
            onExit();
          }
          break;
        case "f":
        case "F":
          void toggleFullscreen();
          break;
        case "n":
        case "N":
          setNotes((value) => !value);
          break;
        case "h":
        case "H":
          setChrome((value) => !value);
          break;
        default:
          break;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go, onExit, toggleFullscreen, total]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  if (!slide) return null;

  return (
    <div className="deck" role="region" aria-label="وضع العرض">
      <div className="deck__stage" key={index}>
        <div className="deck__slide">
          <SlideBody slide={slide} index={index} />
        </div>
        <div className="deck__noise" aria-hidden="true" />
        {notes && slide.notes ? (
          <div className="deck__notes">
            <b>ملاحظات المدرّس</b>
            {slide.notes}
          </div>
        ) : null}
        {chrome ? (
          <p className="deck__hint">
            ← التالي · → السابق · F ملء الشاشة · N الملاحظات · H إخفاء الأدوات
          </p>
        ) : null}
      </div>

      <div className="deck-bar" data-hidden={!chrome}>
        <button
          type="button"
          className="deck-bar__btn"
          onClick={onExit}
          aria-label="إنهاء العرض والعودة"
        >
          <CloseIcon />
        </button>
        <span className="deck-bar__sep" aria-hidden="true" />
        <div className="deck-bar__group">
          <button
            type="button"
            className="deck-bar__btn"
            onClick={() => go(-1)}
            disabled={index === 0}
            aria-label="الشريحة السابقة"
          >
            <ChevronRight />
          </button>
          <button
            type="button"
            className="deck-bar__btn"
            onClick={() => go(1)}
            disabled={index === total - 1}
            aria-label="الشريحة التالية"
          >
            <ChevronLeft />
          </button>
        </div>
        <span className="deck-bar__count">
          <b>{String(index + 1).padStart(2, "0")}</b> / {total}
        </span>
        <div className="deck-bar__progress" aria-hidden="true">
          <i style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
        <span className="deck-bar__title">
          {slide.kind === "title"
            ? "الافتتاح"
            : slide.kind === "closing"
              ? "الخاتمة"
              : "eyebrow" in slide
                ? slide.eyebrow
                : "شريحة"}
        </span>
        <div className="deck-bar__group">
          <button
            type="button"
            className="deck-bar__btn"
            onClick={() => setNotes((value) => !value)}
            aria-pressed={notes}
            aria-label="إظهار ملاحظات المدرّس"
          >
            N
          </button>
          <button
            type="button"
            className="deck-bar__btn"
            onClick={() => void toggleFullscreen()}
            aria-label="ملء الشاشة"
          >
            <FullscreenIcon />
          </button>
          <Link href="/references" className="deck-bar__btn" aria-label="المراجع">
            المراجع
          </Link>
        </div>
      </div>
    </div>
  );
}
