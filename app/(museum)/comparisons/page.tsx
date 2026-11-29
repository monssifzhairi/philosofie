import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ComparisonLab from "@/components/ComparisonLab";
import { PageHero, SectionHead, TextLink } from "@/components/ui";
import { ArrowLeft } from "@/components/icons";
import { COMPARISON_ESSAYS } from "@/lib/content/comparisons";
import { PHILOSOPHERS } from "@/lib/content/philosophers";

export const metadata: Metadata = {
  title: "مختبر المقارنة",
  description:
    "قارن مواقف الفلاسفة من الرغبة: اختر فيلسوفين ومحورًا، ثم اقرأ الموقف والحجة والحدّ، مع أربع مقارنات تحريرية وروابط إلى الملفات الكاملة.",
  alternates: { canonical: "/comparisons" },
};

const SLUG_BY_NAME: Record<string, string> = Object.fromEntries(
  PHILOSOPHERS.map((philosopher) => [philosopher.name, philosopher.slug]),
);

export default function ComparisonsPage() {
  return (
    <>
      <PageHero
        eyebrow="المختبر · Comparison Lab"
        title={
          <>
            فيلسوفان،
            <br />
            <em>سؤال واحد</em>
          </>
        }
        lede="الفكرة تُفهم باعتراضها. اختر فيلسوفين ومحورًا من المحاور الثلاثة، ثم اقرأ موقف كل واحد في ثلاث طبقات: الخلاصة، الحجّة، والحدّ. المقارنة ليست حكمًا بالصحّة والخطأ، بل أداة لقياس المسافة بين تصوّرين."
        variant="plain"
        aside={[
          { label: "الملفات", value: "٩ فلاسفة · ٣ محاور · ٢٧ موقفًا" },
          { label: "الطبقات", value: "الخلاصة · الحجّة · الحدّ" },
          { label: "المقالات", value: `${COMPARISON_ESSAYS.length} مقارنات تحريرية` },
        ]}
      />

      <section className="section section--flush-top">
        <div className="shell">
          <Reveal>
            <ComparisonLab />
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="shell">
          <Reveal>
            <SectionHead
              eyebrow="مقارنات تحريرية · Essays"
              title="أربع مقارنات لا تُغلق السؤال"
              lede="كل مقارنة تبدأ من تشابه ظاهري، ثم تكشف اختلافًا في النتيجة. اقرأها كمحاولات، لا كأحكام نهائية."
            />
          </Reveal>

          <div className="stack-lg mt-lg">
            {COMPARISON_ESSAYS.map((essay, index) => (
              <Reveal key={essay.id}>
                <article>
                  <div className="row-between" style={{ marginBottom: "1rem" }}>
                    <div>
                      <span className="eyebrow">مقارنة {String(index + 1).padStart(2, "0")}</span>
                      <h3 className="section-head__title" style={{ fontSize: "var(--text-h2)", marginTop: "0.6rem" }}>
                        {essay.title}
                      </h3>
                    </div>
                    <span className="text-gold" style={{ fontFamily: "var(--font-display)" }}>
                      {essay.subtitle}
                    </span>
                  </div>

                  <div className="essay-pair">
                    <div>
                      <span className="eyebrow eyebrow--muted">{essay.left.name}</span>
                      <h4 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", fontWeight: 400 }}>
                        {essay.left.title}
                      </h4>
                      <p>{essay.left.text}</p>
                      <Link href={`/philosophers/${SLUG_BY_NAME[essay.left.name] ?? ""}`} className="text-link">
                        <span>ملفّ {essay.left.name}</span>
                        <ArrowLeft />
                      </Link>
                    </div>
                    <div>
                      <span className="eyebrow eyebrow--muted">{essay.right.name}</span>
                      <h4 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", fontWeight: 400 }}>
                        {essay.right.title}
                      </h4>
                      <p>{essay.right.text}</p>
                      <Link
                        href={`/philosophers/${SLUG_BY_NAME[essay.right.name] ?? ""}`}
                        className="text-link"
                      >
                        <span>ملفّ {essay.right.name}</span>
                        <ArrowLeft />
                      </Link>
                    </div>
                  </div>

                  <div style={{ border: "1px solid var(--line)", borderTop: 0, padding: "1.1rem clamp(1.2rem, 2.5vw, 2rem)" }}>
                    <span className="eyebrow eyebrow--muted">تركيب</span>
                    <p style={{ marginTop: "0.5rem", color: "var(--ivory-dim)", lineHeight: 1.9 }}>
                      {essay.synthesis}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ background: "var(--ink-2)", borderBlock: "1px solid var(--line)" }}>
        <div className="shell">
          <div className="grid12" style={{ alignItems: "center" }}>
            <div className="span-8">
              <span className="eyebrow">تمرين</span>
              <h2 className="section-head__title" style={{ marginBlock: "0.8rem" }}>
                اختر موقفًا واحدًا، واكتب ضده
              </h2>
              <p className="text-muted" style={{ maxWidth: "58ch", lineHeight: 1.95 }}>
                أفضل تدريب على التفكير الفلسفي ليس أن تختار فيلسوفك المفضّل، بل أن
                تُدافع عن موقف لا تحبّه، ثم تعود إلى موقفك وقد تغيّر قليلًا. جرّب
                ذلك مع موقف سبينوزا: «الحرية وعي بالضرورة»، أو موقف سارتر: «نحن
                محكومون بالحرية».
              </p>
            </div>
            <div className="span-4" style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
              <Link href="/glossary" className="btn">
                <span>المعجم</span>
              </Link>
              <Link href="/map" className="btn btn--gold">
                <span>الخريطة</span>
                <ArrowLeft className="btn__arrow" />
              </Link>
            </div>
          </div>
          <div className="mt-md">
            <TextLink href="/axis/need">ابدأ من المحور الأول</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
