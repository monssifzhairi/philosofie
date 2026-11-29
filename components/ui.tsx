import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "./icons";

export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  imageAlt,
  aside,
  variant = "image",
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  image?: string;
  imageAlt?: string;
  aside?: { label: string; value: string }[];
  variant?: "image" | "plain";
  children?: ReactNode;
}) {
  return (
    <section
      className={`page-hero${variant === "plain" ? " page-hero--plain" : ""}`}
    >
      {image ? (
        <div className="page-hero__bg" aria-hidden="true">
          <img src={image} alt={imageAlt ?? ""} width={1920} height={1080} />
        </div>
      ) : null}
      <div className="shell page-hero__inner">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-hero__title">{title}</h1>
          <p className="page-hero__lede">{lede}</p>
          {children}
        </div>
        {aside && aside.length > 0 ? (
          <div className="page-hero__aside">
            <dl>
              {aside.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  center?: boolean;
}) {
  return (
    <div className={`section-head${center ? " section-head--center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-head__title">{title}</h2>
      {lede ? <p className="section-head__lede">{lede}</p> : null}
    </div>
  );
}

export function Plate({
  src,
  alt,
  caption,
  source,
  index,
  width = 1100,
  height = 1375,
  hover = true,
  priority = false,
}: {
  src: string;
  alt: string;
  caption: string;
  source: string;
  index?: string;
  width?: number;
  height?: number;
  hover?: boolean;
  priority?: boolean;
}) {
  return (
    <figure className={`plate${hover ? " plate--hover" : ""}`}>
      <div className="plate__frame" style={{ aspectRatio: `${width} / ${height}` }}>
        {index ? <span className="plate__index">{index}</span> : null}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
      <figcaption>
        <span>{caption}</span>
        <span className="plate__source">{source}</span>
      </figcaption>
    </figure>
  );
}

export function PullQuote({
  text,
  source,
  original,
  large = false,
}: {
  text: string;
  source: string;
  original?: string;
  large?: boolean;
}) {
  return (
    <blockquote className={`pullquote${large ? " pullquote--large" : ""}`}>
      <p className="pullquote__text">«{text}»</p>
      {original ? <p className="pullquote__orig">{original}</p> : null}
      <footer className="pullquote__source">
        <b>{source}</b>
        <span>· ترجمة أُعدّت لهذا المعرض</span>
      </footer>
    </blockquote>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="text-link">
      <span>{children}</span>
      <ArrowLeft />
    </Link>
  );
}

export function Tag({
  children,
  gold = false,
}: {
  children: ReactNode;
  gold?: boolean;
}) {
  return <span className={`tag${gold ? " tag--gold" : ""}`}>{children}</span>;
}
