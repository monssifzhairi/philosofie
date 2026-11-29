import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { PullQuote, SectionHead, Tag } from "@/components/ui";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { PHILOSOPHERS } from "@/lib/content/philosophers";
import { SITE } from "@/lib/content/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return PHILOSOPHERS.map((philosopher) => ({ slug: philosopher.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const philosopher = PHILOSOPHERS.find((item) => item.slug === slug);
  if (!philosopher) notFound();
  return {
    title: `${philosopher.name} — الرغبة`,
    description: philosopher.summary,
    alternates: { canonical: `/philosophers/${philosopher.slug}` },
    openGraph: {
      title: `${philosopher.name} | ${SITE.nameAr}`,
      description: philosopher.summary,
      images: [philosopher.portrait],
    },
  };
}

export default async function PhilosopherPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = PHILOSOPHERS.findIndex((item) => item.slug === slug);
  const philosopher = PHILOSOPHERS[index];
  if (!philosopher) notFound();

  const previous = index > 0 ? PHILOSOPHERS[index - 1]! : PHILOSOPHERS[PHILOSOPHERS.length - 1]!;
  const next = index < PHILOSOPHERS.length - 1 ? PHILOSOPHERS[index + 1]! : PHILOSOPHERS[0]!;

  return (
    <>
      <article>
        <header className="shell phil-hero">
          <div className="phil-hero__portrait">
            <img
              src={philosopher.portrait}
              alt={philosopher.portraitAlt}
              width={1000}
              height={1250}
              fetchPriority="high"
              loading="eager"
            />
          </div>

          <div className="phil-hero__body">
            <span className="eyebrow">
              ملفّ {String(index + 1).padStart(2, "0")} / {PHILOSOPHERS.length} ·{" "}
              {philosopher.eraLabel}
            </span>
            <h1 className="phil-hero__name">{philosopher.name}</h1>
            <p className="phil-hero__latin">
              {philosopher.latin} · {philosopher.dates}
            </p>
            <p className="text-muted" style={{ lineHeight: 1.9, maxWidth: "52ch" }}>
              {philosopher.summary}
            </p>
            <dl className="phil-hero__facts">
              <div>
                <dt>الاسم الكامل</dt>
                <dd>{philosopher.fullName}</dd>
              </div>
              <div>
                <dt>الفترة</dt>
                <dd>{philosopher.period}</dd>
              </div>
              <div>
                <dt>المدرسة</dt>
                <dd>{philosopher.school}</dd>
              </div>
            </dl>
            <p className="fineprint">{philosopher.portraitCredit}</p>
          </div>
        </header>

        <div className="shell section">
          <div className="phil-body">
            <aside className="phil-aside">
              <div className="phil-aside__block">
                <h3>مفاتيح الملف</h3>
                <ul>
                  {philosopher.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>
              </div>

              <div className="phil-aside__block">
                <h3>صلته بالمحاور</h3>
                <ul>
                  {philosopher.axes.map((axis) => (
                    <li key={axis.slug}>
                      <Link href={`/axis/${axis.slug}`} className="text-gold">
                        {axis.title}
                      </Link>
                      <span style={{ display: "block", color: "var(--muted)", marginTop: "0.2rem" }}>
                        {axis.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="phil-aside__block">
                <h3>تأثيرات ومَن تأثّر بهم</h3>
                <ul>
                  {philosopher.influences.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="phil-aside__block">
                <h3>انتقل</h3>
                <p>
                  <Link href="/comparisons" className="text-link">
                    قارن {philosopher.name} بغيره
                  </Link>
                </p>
                <p>
                  <Link href="/glossary" className="text-link">
                    المصطلحات المرتبطة
                  </Link>
                </p>
              </div>
            </aside>

            <div className="phil-summary">
              <section className="stack" style={{ marginBottom: "2.5rem" }}>
                <div className="prose">
                  <h2 className="section-head__title" style={{ fontSize: "var(--text-h2)" }}>
                    السيرة والسياق
                  </h2>
                  {philosopher.biography.map((paragraph) => (
                    <p key={paragraph.slice(0, 30)}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section style={{ marginBottom: "2.5rem" }}>
                <span className="eyebrow">الموقف من الرغبة</span>
                <h2 className="section-head__title" style={{ marginBlock: "0.8rem 1rem" }}>
                  {philosopher.positionTitle}
                </h2>
                <div className="prose">
                  <p className="lead">{philosopher.positionLead}</p>
                  {philosopher.position.map((paragraph) => (
                    <p key={paragraph.slice(0, 30)}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section style={{ marginBottom: "2.5rem" }}>
                <span className="eyebrow">الحجج · Arguments</span>
                <div style={{ marginTop: "1rem" }}>
                  {philosopher.arguments.map((argument, argIndex) => (
                    <div className="position" key={argument.claim}>
                      <div className="position__head">
                        <span className="axis-index__num">
                          {String(argIndex + 1).padStart(2, "0")}
                        </span>
                        <h3 className="position__name">{argument.claim}</h3>
                      </div>
                      <div className="position__body">
                        <p>{argument.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <div style={{ marginBlock: "2.5rem" }}>
                <PullQuote
                  text={philosopher.quote.text}
                  original={philosopher.quote.original}
                  source={philosopher.quote.source}
                  large
                />
                {!philosopher.quote.direct ? (
                  <p className="fineprint" style={{ marginTop: "0.8rem" }}>
                    هذه الصياغة تلخيصية لموقف صاحبه، وليست نقلًا حرفيًّا.
                  </p>
                ) : null}
              </div>

              <section style={{ marginBottom: "2.5rem" }}>
                <span className="eyebrow">أعمال أساسية</span>
                <ul className="works-list mt-sm">
                  {philosopher.works.map((work) => (
                    <li key={work.title}>
                      <span>{work.date}</span>
                      <span>
                        {work.title}
                        {work.note ? (
                          <em style={{ display: "block", color: "var(--muted-deep)", fontStyle: "normal", fontSize: "0.85em", marginTop: "0.2rem" }}>
                            {work.note}
                          </em>
                        ) : null}
                      </span>
                      <span>{work.latin}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <span className="eyebrow">المراجع والقراءات · Bibliography</span>
                <ul className="stack-sm mt-sm">
                  {philosopher.bibliography.map((reference) => (
                    <li key={reference.text} className="fineprint" style={{ marginTop: "0.7rem" }}>
                      {reference.url ? (
                        <a href={reference.url} target="_blank" rel="noreferrer noopener" dir="ltr">
                          {reference.text}
                        </a>
                      ) : (
                        reference.text
                      )}
                    </li>
                  ))}
                </ul>
                {philosopher.furtherReading ? (
                  <p className="fineprint" style={{ marginTop: "1rem" }}>
                    قراءة إضافية: {philosopher.furtherReading}
                  </p>
                ) : null}
              </section>
            </div>
          </div>

          <nav className="phil-pager" aria-label="بقية الفلاسفة">
            <Link href={`/philosophers/${previous.slug}`} className="phil-pager__item">
              <span className="eyebrow eyebrow--muted">
                <ArrowRight /> السابق
              </span>
              <b>{previous.name}</b>
            </Link>
            <Link href="/philosophers" className="phil-pager__item phil-pager__item--center">
              <span className="eyebrow eyebrow--muted">المكتبة</span>
              <b>كل الفلاسفة</b>
            </Link>
            <Link href={`/philosophers/${next.slug}`} className="phil-pager__item phil-pager__item--end">
              <span className="eyebrow eyebrow--muted">
                التالي <ArrowLeft />
              </span>
              <b>{next.name}</b>
            </Link>
          </nav>
        </div>
      </article>

      <section className="section section--tight" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="shell">
          <Reveal>
            <SectionHead
              eyebrow="من الملف إلى السؤال"
              title="لماذا يهمّ هذا الموقف اليوم؟"
              lede="كل موقف فلسفي إجابة عن سؤال نعيشه: هل نروّض رغباتنا، أم نحرّرها، أم نتعلّم أن نفهمها؟"
            />
          </Reveal>
          <div className="row-between mt-md">
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {philosopher.axes.map((axis) => (
                <Tag key={axis.slug} gold>
                  {axis.title}
                </Tag>
              ))}
            </div>
            <Link href="/conclusion" className="btn btn--gold">
              <span>الخاتمة</span>
              <ArrowLeft className="btn__arrow" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
