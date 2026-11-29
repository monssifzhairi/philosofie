import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, SectionHead } from "@/components/ui";
import { ArrowLeft } from "@/components/icons";
import { REFERENCE_COUNT, REFERENCE_GROUPS } from "@/lib/content/references";

export const metadata: Metadata = {
  title: "المراجع والمصادر",
  description:
    "قائمة المراجع الكاملة لمعرض الرغبة: النصوص الفلسفية الأصلية، المداخل الموسوعية، الدراسات النقدية، ومصادر الصور. مع منهج التوثيق والاقتباس.",
  alternates: { canonical: "/references" },
};

const PORTRAITS = [
  { name: "أفلاطون", credit: "رأس رخامي، المتاحف الكابيتولينية، روما" },
  { name: "أرسطو", credit: "نسخة رومانية بعد ليسيبوس، قصر ألتمبس، روما" },
  { name: "أبيقور", credit: "تمثال نصفي رخامي، المتحف البريطاني، لندن" },
  { name: "سبينوزا", credit: "نقش معاصر، مكتبة هيرتسوغ أوغست، فولفنبوتل" },
  { name: "شوبنهاور", credit: "صورة فوتوغرافية/طبعة حجرية، ١٨٥٩" },
  { name: "نيتشه", credit: "صورة فوتوغرافية، ١٨٧٥" },
  { name: "فرويد", credit: "صورة فوتوغرافية، هالبرشتات، ١٩٢١" },
  { name: "سارتر", credit: "صورة فوتوغرافية، ١٩٦٥ (ويكيميديا كومنز)" },
  { name: "هيغل", credit: "بورتريه ليا شليزينغر، ١٨٣١" },
];

export default function ReferencesPage() {
  return (
    <>
      <PageHero
        eyebrow="المراجع · References"
        title={
          <>
            ما نقف
            <br />
            <em>عليه</em>
          </>
        }
        lede={`${REFERENCE_COUNT} مرجعًا بين نصوص أصلية ومداخل موسوعية ودراسات ومصادر بصرية. كل اقتباس في المعرض يعود إلى موضع محدّد، وكل صورة تاريخية مذكورة بمصدرها.`}
        variant="plain"
        aside={[
          { label: "المجموعات", value: `${REFERENCE_GROUPS.length} مجموعات` },
          { label: "الاقتباس", value: "الترجمة العربية أُعدّت للعرض، والنص الأصلي مذكور حين توفر" },
          { label: "الصور", value: "صور تاريخية للفلاسفة + أعمال مفاهيمية أُنتجت للمعرض" },
        ]}
      />

      <section className="section section--flush-top">
        <div className="shell">
          <div className="grid12" style={{ alignItems: "start" }}>
            <Reveal className="span-4">
              <div className="refs-note" style={{ position: "sticky", top: "calc(var(--header-h) + 2rem)" }}>
                <span className="eyebrow eyebrow--ar">منهج التوثيق</span>
                <p>
                  نعتمد في النصوص الأصلية على الطبعات النقدية والترجمات
                  المعتمدة، ونشير إلى الكتاب والجزء والفقرة أو ترقيم ستفانوس حيث
                  أمكن. الترجمة العربية في المعرض ليست نقلًا حرفيًّا عن ترجمة
                  منشورة إلا إذا ذُكر خلاف ذلك.
                </p>
                <p>
                  نُفرّق بين <b>الاقتباس المباشر</b> (نص موثّق بموضعه) و<b>الصياغة
                  التركيبية</b> (تلخيص لنا، يُذكر بوصفه كذلك). لا ننسب إلى فيلسوف
                  ما لم يقله.
                </p>
                <p>
                  <b>الصور:</b> صور الفلاسفة تاريخية (تماثيل، لوحات، صور
                  فوتوغرافية) من مصادر متاحف ومجموعات عامة. الأعمال المفاهيمية
                  الأخرى أُنتجت خصيصًا للمعرض بالذكاء الاصطناعي، ولا تُقدَّم
                  بوصفها وثائق تاريخية.
                </p>
              </div>
            </Reveal>

            <div className="span-8">
              {REFERENCE_GROUPS.map((group, index) => (
                <Reveal key={group.id}>
                  <section style={{ marginBottom: "clamp(2.5rem, 4vw, 4rem)" }}>
                    <div className="row-between" style={{ marginBottom: "0.8rem" }}>
                      <div>
                        <span className="eyebrow">{group.latin}</span>
                        <h2 className="section-head__title" style={{ fontSize: "var(--text-h2)", marginTop: "0.5rem" }}>
                          {group.title}
                        </h2>
                      </div>
                      <span className="text-gold" style={{ fontFamily: "var(--font-latin)", fontSize: "1.4rem" }}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="fineprint" style={{ marginBottom: "1rem" }}>
                      {group.note}
                    </p>

                    <ol className="ref-group">
                      {group.items.map((reference, refIndex) => (
                        <li className="ref-item" key={reference.id}>
                          <span className="ref-item__num">
                            {String(refIndex + 1).padStart(2, "0")}
                          </span>
                          <div className="ref-item__body">
                            <span className="ref-item__title">{reference.title}</span>
                            <span className="ref-item__meta">{reference.meta}</span>
                            {reference.note ? (
                              <span className="fineprint">{reference.note}</span>
                            ) : null}
                            {reference.url ? (
                              <a
                                className="ref-item__url"
                                href={reference.url}
                                target="_blank"
                                rel="noreferrer noopener"
                              >
                                {reference.url}
                              </a>
                            ) : null}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="shell">
          <Reveal>
            <SectionHead
              eyebrow="مصادر الصور · Image Credits"
              title="الوجوه، ومصادرها"
              lede="التسع صور المستعملة في مكتبة الفلاسفة تاريخية، عُدّلت لونيًّا لتناسب هوية المعرض دون تغيير ملامحها."
            />
          </Reveal>
          <div className="grid12 mt-lg">
            {PORTRAITS.map((portrait, index) => (
              <Reveal key={portrait.name} className="span-4" delay={(index % 3) * 60}>
                <div className="method-card">
                  <span className="method-card__num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{portrait.name}</h3>
                  <p>{portrait.credit}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="row-between mt-lg" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.6rem" }}>
            <p className="fineprint" style={{ maxWidth: "56ch" }}>
              الأعمال المفاهيمية الثمانية في المعرض أُنتجت بواسطة نموذج توليد صور
              لصالح هذا المشروع، وهي ذات طابع رمزي لا وثائقي.
            </p>
            <Link href="/presentation" className="btn btn--gold">
              <span>وضع العرض</span>
              <ArrowLeft className="btn__arrow" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
