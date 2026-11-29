import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import Quiz from "@/components/Quiz";
import { Plate, PullQuote, SectionHead, TextLink } from "@/components/ui";
import { ArrowLeft, CompassIcon } from "@/components/icons";
import { AXES, type AxisBlock } from "@/lib/content/axes";
import { PHILOSOPHERS } from "@/lib/content/philosophers";
import { SITE } from "@/lib/content/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return AXES.map((axis) => ({ slug: axis.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const axis = AXES.find((item) => item.slug === slug);
  if (!axis) notFound();
  return {
    title: `${axis.title} — المحور ${axis.num}`,
    description: axis.lede,
    alternates: { canonical: `/axis/${axis.slug}` },
    openGraph: { title: `${axis.title} | ${SITE.nameAr}`, description: axis.question },
  };
}

const PHILOSOPHER_BY_SLUG = new Map(PHILOSOPHERS.map((p) => [p.slug, p]));

function renderBlock(block: AxisBlock, key: string): ReactNode {
  switch (block.type) {
    case "image":
      return (
        <div className="axis-plate" key={key}>
          <Plate
            src={block.src}
            alt={block.alt}
            caption={block.caption}
            source={block.source}
            index={block.index}
            width={1600}
            height={1200}
          />
        </div>
      );
    case "quote":
      return (
        <div key={key} style={{ marginBlock: "1.2rem" }}>
          <PullQuote
            text={block.text}
            original={block.original}
            source={block.source}
            large={false}
          />
        </div>
      );
    case "defs":
      return (
        <div className="def-grid" key={key}>
          {block.items.map((item) => (
            <div className="def-card" key={item.term}>
              <span className="def-card__orig">{item.orig}</span>
              <h3 className="def-card__term">{item.term}</h3>
              <p>{item.text}</p>
              {item.foot ? <p className="def-card__foot">{item.foot}</p> : null}
            </div>
          ))}
        </div>
      );
    case "reflect":
      return (
        <div className="reflect" key={key}>
          <span className="reflect__label">
            <CompassIcon />
            وقفة تأمّل · Reflect
          </span>
          <p>{block.text}</p>
        </div>
      );
    case "table":
      return (
        <div key={key} style={{ overflowX: "auto" }}>
          <table className="compare-table">
            <caption>{block.caption}</caption>
            <thead>
              <tr>
                {block.head.map((head) => (
                  <th scope="col" key={head}>
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, index) =>
                    index === 0 ? (
                      <th scope="row" key={`${cell}-${index}`}>
                        {cell}
                      </th>
                    ) : (
                      <td key={`${cell}-${index}`}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "position": {
      const philosopher = PHILOSOPHER_BY_SLUG.get(block.slug);
      return (
        <div className="position" key={key}>
          <div className="position__head">
            <span className="position__claim">{block.claim}</span>
            <h3 className="position__name">
              {philosopher ? (
                <Link href={`/philosophers/${philosopher.slug}`}>{philosopher.name}</Link>
              ) : (
                block.slug
              )}
            </h3>
            {philosopher ? (
              <Link href={`/philosophers/${philosopher.slug}`} className="text-link">
                <span>ملفّ الفيلسوف</span>
                <ArrowLeft />
              </Link>
            ) : null}
          </div>
          <div className="position__body">
            <p>{block.text}</p>
          </div>
        </div>
      );
    }
    case "note":
      return (
        <div className="note-card" key={key}>
          <b>{block.title}</b>
          <p style={{ marginTop: "0.5rem" }}>{block.text}</p>
        </div>
      );
    case "callout":
      return (
        <div className="callout" key={key}>
          <span className="callout__mark" aria-hidden="true">
            §
          </span>
          <div>
            <h3>{block.title}</h3>
            <p>{block.text}</p>
          </div>
        </div>
      );
    default:
      return null;
  }
}

function renderBlocks(blocks: AxisBlock[]) {
  const output: ReactNode[] = [];
  let textRun: ReactNode[] = [];

  const flush = () => {
    if (textRun.length === 0) return;
    output.push(
      <div className="prose" key={`text-${output.length}`}>
        {textRun}
      </div>,
    );
    textRun = [];
  };

  blocks.forEach((block, index) => {
    const key = `${block.type}-${index}`;
    if (block.type === "p") {
      textRun.push(<p key={key}>{block.text}</p>);
      return;
    }
    if (block.type === "h3") {
      textRun.push(<h3 key={key}>{block.text}</h3>);
      return;
    }
    if (block.type === "list") {
      textRun.push(
        <ul key={key}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>,
      );
      return;
    }
    flush();
    output.push(renderBlock(block, key));
  });
  flush();
  return output;
}

export default async function AxisPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = AXES.findIndex((item) => item.slug === slug);
  const axis = AXES[index];
  if (!axis) notFound();

  const indexUnused = AXES.findIndex((item) => item.slug === axis.slug);
  const previous = index > 0 ? AXES[index - 1] : undefined;
  const next = index < AXES.length - 1 ? AXES[index + 1] : undefined;
  const philosophers = axis.philosopherSlugs
    .map((item) => PHILOSOPHER_BY_SLUG.get(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <section className="page-hero axis-hero">
        <div className="page-hero__bg" aria-hidden="true">
          <img src={axis.heroImage} alt={axis.heroAlt} width={1920} height={1080} />
        </div>
        <div className="shell page-hero__inner">
          <div>
            <span className="eyebrow">المحور {axis.num} · Axis {axis.num} · {axis.latin}</span>
            <h1 className="page-hero__title">{axis.title}</h1>
            <p className="page-hero__lede">{axis.lede}</p>
            <div className="axis-hero__question">
              <span>السؤال الموجِّه</span>
              {axis.question}
            </div>
          </div>
          <div className="page-hero__aside">
            <dl>
              <div>
                <dt>زمن القراءة</dt>
                <dd>{axis.readingTime}</dd>
              </div>
              <div>
                <dt>أقسام المحور</dt>
                <dd>{axis.sections.length} أقسام + اختبار</dd>
              </div>
              <div>
                <dt>فلاسفة المحور</dt>
                <dd>{philosophers.map((p) => p.name).join(" · ")}</dd>
              </div>
              <div>
                <dt>الصورة</dt>
                <dd>{axis.heroCaption}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="axis-layout">
            <aside className="axis-toc" aria-label="محتويات المحور">
              <span className="axis-toc__title">In this axis</span>
              <ol>
                {axis.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.title}</a>
                  </li>
                ))}
                <li>
                  <a href="#summary">الخلاصة</a>
                </li>
                <li>
                  <a href="#quiz">اختبر فهمك</a>
                </li>
              </ol>
              <div className="axis-toc__progress">
                <i aria-hidden="true" />
                المحور {index + 1} من {AXES.length}
              </div>
              <div className="mt-md">
                <Link href="/map" className="text-link">
                  <span>الخريطة المفاهيمية</span>
                  <CompassIcon />
                </Link>
              </div>
            </aside>

            <div className="axis-main">
              <Reveal>
                <div className="prose">
                  {axis.opening.map((paragraph) => (
                    <p className="lead" key={paragraph.slice(0, 24)}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>

              {axis.sections.map((section, sectionIndex) => (
                <Reveal key={section.id}>
                  <section className="axis-section" id={section.id}>
                    <header className="axis-section__head">
                      <span className="eyebrow">
                        {String(sectionIndex + 1).padStart(2, "0")} · القسم
                      </span>
                      <h2>{section.title}</h2>
                    </header>
                    {renderBlocks(section.blocks)}
                  </section>
                </Reveal>
              ))}

              <Reveal>
                <section className="axis-section" id="summary">
                  <header className="axis-section__head">
                    <span className="eyebrow">خلاصة المحور · Summary</span>
                    <h2>{axis.summary.title}</h2>
                  </header>
                  <div className="prose">
                    <p>{axis.summary.text}</p>
                  </div>
                  <div className="axis-connect">
                    {philosophers.map((philosopher) => (
                      <Link
                        key={philosopher.slug}
                        href={`/philosophers/${philosopher.slug}`}
                        className="axis-connect__row"
                      >
                        <span className="eyebrow eyebrow--muted">{philosopher.name}</span>
                        <span>{philosopher.summary}</span>
                        <ArrowLeft />
                      </Link>
                    ))}
                  </div>
                </section>
              </Reveal>

              <Reveal>
                <section className="axis-section axis-quiz" id="quiz">
                  <Quiz questions={axis.quiz} title={`اختبر فهمك: ${axis.title}`} />
                </section>
              </Reveal>

              <div className="row-between" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.6rem" }}>
                {previous ? (
                  <Link href={`/axis/${previous.slug}`} className="text-link">
                    <span>السابق: {previous.title}</span>
                    <ArrowLeft />
                  </Link>
                ) : (
                  <TextLink href="/problem">السابق: الوضعية المشكلة</TextLink>
                )}
                {next ? (
                  <Link href={`/axis/${next.slug}`} className="btn btn--gold">
                    <span>التالي: {next.title}</span>
                    <ArrowLeft className="btn__arrow" />
                  </Link>
                ) : (
                  <Link href="/conclusion" className="btn btn--gold">
                    <span>الخاتمة</span>
                    <ArrowLeft className="btn__arrow" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <Reveal>
            <SectionHead
              eyebrow="محاور أخرى"
              title="أكمل الطريق"
              center
            />
          </Reveal>
          <div className="axis-nav mt-md" role="list">
            {AXES.map((item) => (
              <Link
                role="listitem"
                key={item.slug}
                href={`/axis/${item.slug}`}
                className="axis-nav__item"
                data-active={item.slug === axis.slug ? "true" : undefined}
              >
                <span className="axis-nav__num">المحور {item.num}</span>
                <span className="axis-nav__title">{item.title}</span>
                <span>{item.question}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
