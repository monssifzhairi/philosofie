import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, SectionHead, TextLink } from "@/components/ui";
import { ArrowLeft } from "@/components/icons";
import { PHILOSOPHERS } from "@/lib/content/philosophers";

export const metadata: Metadata = {
  title: "مكتبة الفلاسفة",
  description:
    "تسعة ملفات فلسفية عن الرغبة: أفلاطون، أرسطو، أبيقور، سبينوزا، شوبنهاور، نيتشه، فرويد، سارتر، هيغل. السيرة، الموقف، الحجج، الأعمال، والمراجع.",
  alternates: { canonical: "/philosophers" },
};

export default function PhilosophersPage() {
  return (
    <>
      <PageHero
        eyebrow="المكتبة · The Library"
        title={
          <>
            تسعة <em>فلاسفة</em>
            <br />
            وسؤال واحد
          </>
        }
        lede="لا يوجد «موقف فلسفي» بلا صاحبه. في هذه المكتبة تسعة ملفات كاملة: سياق تاريخي، موقع من الرغبة، حجج مفصّلة، صلته بالمحاور الثلاثة، أعماله، ومراجعه. الصور تاريخية، لا مولّدة."
        variant="plain"
        aside={[
          { label: "العدد", value: "٩ ملفات · من القرن الخامس ق.م إلى القرن العشرين" },
          { label: "البنية", value: "سيرة · موقف · ثلاث حجج · اقتباس موثّق · أعمال · مراجع" },
          { label: "الاستعمال", value: "مرجع للطالب وللمدرّس، ومادة للعرض" },
        ]}
      >
        <div className="facts" style={{ marginTop: "0.6rem" }}>
          <span className="fact-tag">صور تاريخية موثّقة</span>
          <span className="fact-tag">اقتباسات بمواضعها</span>
          <span className="fact-tag">صلات بالمحاور الثلاثة</span>
        </div>
      </PageHero>

      <section className="section section--flush-top">
        <div className="shell">
          <Reveal>
            <div className="row-between" style={{ marginBottom: "1.4rem" }}>
              <SectionHead
                eyebrow="الفهرس · Index"
                title="اختر فيلسوفًا لتبدأ"
                lede="مرتّبون ترتيبًا زمنيًّا. كل بطاقة تُظهر موقعه المختصر من الرغبة."
              />
              <TextLink href="/comparisons">قارن بينهم</TextLink>
            </div>
          </Reveal>

          <div className="phil-grid">
            {PHILOSOPHERS.map((philosopher, index) => (
              <article className="phil-card" key={philosopher.slug}>
                <div className="phil-card__media">
                  <img
                    src={philosopher.portrait}
                    alt={philosopher.portraitAlt}
                    width={1000}
                    height={1250}
                    loading={index < 3 ? "eager" : "lazy"}
                  />
                  <span className="phil-card__num">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div>
                  <p className="phil-card__en">{philosopher.latin}</p>
                  <h2 className="phil-card__name">{philosopher.name}</h2>
                </div>
                <p className="phil-card__pos">{philosopher.summary}</p>
                <div className="phil-card__dates">
                  <span>{philosopher.dates}</span>
                  <span>{philosopher.eraLabel}</span>
                </div>
                <Link
                  href={`/philosophers/${philosopher.slug}`}
                  className="phil-card__link"
                  aria-label={`ملفّ ${philosopher.name}`}
                />
              </article>
            ))}
          </div>

          <div className="grid12 mt-lg" style={{ alignItems: "start" }}>
            <Reveal className="span-7">
              <div className="prose">
                <h3>كيف تقرأ ملفًّا فلسفيًّا؟</h3>
                <p>
                  ابدأ بالسيرة القصيرة: لا لفهم الشخص، بل لفهم السؤال الذي كان
                  يشغله. ثم انتقل إلى «الموقف»: ما الفكرة المركزية؟ وبعدها إلى
                  «الحجج»: لماذا قال ما قال؟ الحجج هي صلب الملف، لا الاقتباسات
                  الجميلة.
                </p>
                <p>
                  الاقتباس في كل ملف واحد، ومذكور بموضعه. حين يكون النص الأصلي
                  قصيرًا، نعرضه إلى جانب الترجمة. أما التأويلات والقراءات
                  التربوية فهي لنا، ونقول ذلك صراحةً.
                </p>
              </div>
            </Reveal>
            <Reveal className="span-5" delay={100}>
              <div className="refs-note">
                <span className="eyebrow eyebrow--ar">مسارات مقترحة</span>
                <ul className="prose" style={{ paddingInlineStart: "1.1rem", marginTop: "0.6rem" }}>
                  <li>
                    <b>مسار النقص:</b> أفلاطون ← شوبنهاور ← سارتر، ثم هيغل كاعتراض.
                  </li>
                  <li>
                    <b>مسار القوة:</b> سبينوزا ← نيتشه ← فرويد، مع أرسطو خلفيةً.
                  </li>
                  <li>
                    <b>مسار الهدوء:</b> أبيقور ← سبينوزا، ثم شوبنهاور كحدّ أقصى.
                  </li>
                </ul>
                <p style={{ marginTop: "0.9rem" }}>
                  كل مسار ينتهي بموقف ينقض السابق. هذا مقصود: الفكرة تُفهم
                  باعتراضها.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="shell">
          <div className="row-between">
            <div>
              <span className="eyebrow">الخطوة التالية</span>
              <h2 className="section-head__title" style={{ marginTop: "0.7rem" }}>
                ضع فيلسوفين في غرفة واحدة
              </h2>
            </div>
            <Link href="/comparisons" className="btn btn--gold">
              <span>مختبر المقارنة</span>
              <ArrowLeft className="btn__arrow" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
