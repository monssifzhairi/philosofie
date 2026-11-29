import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, PullQuote, SectionHead, TextLink } from "@/components/ui";
import { ArrowLeft, PresentIcon } from "@/components/icons";
import { CONCLUSION } from "@/lib/content/conclusion";

export const metadata: Metadata = {
  title: "خاتمة: درس الرغبة",
  description:
    "خاتمة تركيبية لدرس الرغبة: النقص لا يُلغى بل يُوجَّه، الحرية علاقة بالرغبة لا غيابها، والسعادة ليست نهاية الرغبة. مع أسئلة مفتوحة وحدود التحليل.",
  alternates: { canonical: "/conclusion" },
};

export default function ConclusionPage() {
  return (
    <>
      <PageHero
        eyebrow="الفصل الأخير · Conclusion"
        title={
          <>
            السؤال <em>يبقى</em>
          </>
        }
        lede={CONCLUSION.lede}
        image="/images/art/happiness-horizon.webp"
        imageAlt="شخص يقف على شرفة حجرية أمام أفق ذهبي واسع عند الفجر"
        aside={[
          { label: "المحاور", value: "٣ محاور · ٩ فلاسفة" },
          { label: "الوظيفة", value: "تركيب، لا تلخيص" },
          { label: "ما تبقّى", value: "أسئلة مفتوحة، وحدود صريحة" },
        ]}
      />

      <section className="section">
        <div className="shell shell--narrow">
          <Reveal>
            <div className="prose">
              {CONCLUSION.opening.map((paragraph) => (
                <p className="lead" key={paragraph.slice(0, 26)}>
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="shell">
          {CONCLUSION.sections.map((section, index) => (
            <Reveal key={section.id}>
              <article
                className="grid12"
                style={{
                  alignItems: "start",
                  paddingBlock: "clamp(2rem, 4vw, 3.5rem)",
                  borderTop: "1px solid var(--line)",
                }}
              >
                <div className="span-4">
                  <div style={{ position: "sticky", top: "calc(var(--header-h) + 2rem)" }}>
                    <span className="axis-index__num" style={{ color: "var(--gold)" }}>
                      {section.num}
                    </span>
                    <h2 className="section-head__title" style={{ fontSize: "var(--text-h2)", marginTop: "0.6rem" }}>
                      {section.title}
                    </h2>
                    <p className="fineprint" style={{ marginTop: "0.4rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                      {section.latin}
                    </p>
                    <p className="text-gold" style={{ marginTop: "1rem", lineHeight: 1.9, fontSize: "var(--text-caption)" }}>
                      {section.question}
                    </p>
                  </div>
                </div>

                <div className="span-8">
                  <div className="prose">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 26)}>{paragraph}</p>
                    ))}
                  </div>

                  {section.quote ? (
                    <div style={{ marginBlock: "1.8rem" }}>
                      <PullQuote
                        text={section.quote.text}
                        original={section.quote.original}
                        source={section.quote.source}
                      />
                    </div>
                  ) : null}

                  {section.note ? (
                    <p className="note-card" style={{ marginTop: "1rem" }}>
                      {section.note}
                    </p>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="shell">
          <Reveal>
            <SectionHead
              eyebrow="حدود التحليل · Limits"
              title={CONCLUSION.unresolved.title}
              lede={CONCLUSION.unresolved.intro}
            />
          </Reveal>

          <div className="grid12 mt-lg">
            {CONCLUSION.unresolved.items.map((item, index) => (
              <Reveal key={item.title} className="span-4" delay={index * 80}>
                <div className="method-card">
                  <span className="method-card__num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--ink-2)", borderBlock: "1px solid var(--line)" }}>
        <div className="shell">
          <div className="grid12" style={{ alignItems: "start" }}>
            <Reveal className="span-5">
              <span className="eyebrow">أسئلة للفصل · Questions</span>
              <h2 className="section-head__title" style={{ marginBlock: "1rem 1.2rem" }}>
                خذ سؤالًا واحدًا معك
              </h2>
              <p className="text-muted" style={{ lineHeight: 1.95 }}>
                لا تُقيَّم هذه الأسئلة بجواب صحيح. تُقيَّم بجودة الحجّة، وصدق
                الاعتراض على الذات، والقدرة على الاستشهاد بموقف فلسفي لا برأي
                شخصي.
              </p>
            </Reveal>

            <Reveal className="span-7" delay={100}>
              <ol className="stack" style={{ counterReset: "q" }}>
                {CONCLUSION.questions.map((question, index) => (
                  <li
                    key={question}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "2.4rem 1fr",
                      gap: "0.8rem",
                      alignItems: "baseline",
                      paddingBottom: "0.9rem",
                      borderBottom: "1px solid var(--line)",
                    }}
                  >
                    <span className="axis-index__num" style={{ fontSize: "1rem" }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.15rem, 1rem + 0.6vw, 1.5rem)", lineHeight: 1.7 }}>
                      {question}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="closing__media" aria-hidden="true">
          <img
            src="/images/art/happiness-horizon.webp"
            alt=""
            width={1920}
            height={1080}
            loading="lazy"
          />
        </div>
        <div className="shell closing__inner">
          <span className="eyebrow">آخر كلمة</span>
          <h2 className="closing__title">{CONCLUSION.closing.title}</h2>
          <p className="closing__text">{CONCLUSION.closing.text}</p>
          <div className="closing__actions">
            <Link href="/references" className="btn btn--gold">
              <span>المراجع والمصادر</span>
              <ArrowLeft className="btn__arrow" />
            </Link>
            <Link href="/presentation" className="btn">
              <PresentIcon />
              <span>وضع العرض للفصل</span>
            </Link>
          </div>
          <p style={{ marginTop: "1.4rem" }}>
            <TextLink href="/">العودة إلى بداية المعرض</TextLink>
          </p>
        </div>
      </section>
    </>
  );
}
