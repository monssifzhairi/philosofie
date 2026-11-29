import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ConceptMap from "@/components/ConceptMap";
import { PageHero, SectionHead } from "@/components/ui";
import { ArrowLeft } from "@/components/icons";
import { AXES } from "@/lib/content/axes";

export const metadata: Metadata = {
  title: "الخريطة المفاهيمية",
  description:
    "خريطة تفاعلية لثمانية مفاهيم في درس الرغبة: الرغبة، الحاجة، الإرادة، اللذة، السعادة، الحرية، الإشباع، النقص. اضغط أي مفهوم لعرض معناه وفلاسفته.",
  alternates: { canonical: "/map" },
};

export default function MapPage() {
  return (
    <>
      <PageHero
        eyebrow="الخريطة · Concept Map"
        title={
          <>
            ثمانية مفاهيم،
            <br />
            <em>شبكة واحدة</em>
          </>
        }
        lede="لا تُفهم الرغبة وحدها. إنها عقدة في شبكة من المفاهيم المتصلة: الحاجة تغذّيها، النقص يفسّرها، الإرادة تنظّمها، الحرية تختبرها، واللذة والإشباع والسعادة تحاول أن تُنهيها. اختر مفهومًا لترى موقعه في الشبكة."
        variant="plain"
        aside={[
          { label: "العقد", value: "٨ مفاهيم · الرغبة في المركز" },
          { label: "الاستعمال", value: "نقرة على العقدة، أو تنقّل بلوحة المفاتيح" },
          { label: "في الفصل", value: "مناسب كخريطة على الشاشة أو للطباعة" },
        ]}
      />

      <section className="section section--flush-top">
        <div className="shell">
          <Reveal>
            <ConceptMap />
          </Reveal>

          <div className="grid12 mt-lg" style={{ alignItems: "start" }}>
            <Reveal className="span-7">
              <div className="prose">
                <h3>كيف تقرأ الخريطة؟</h3>
                <p>
                  الخطوط بين المفاهيم ليست «تعريفات»، بل علاقات ممكنة: قد تكون
                  علاقة تفسير، أو تعارض، أو شرط. مثلاً النقص يفسّر الرغبة عند
                  أفلاطون وشوبنهاور، لكنه لا يفسّرها عند سبينوزا بالطريقة نفسها.
                  لهذا فإن النقر على مفهوم يعرض ملاحظات الفلاسفة، لا حكمًا نهائيًّا.
                </p>
                <p>
                  استعمل الخريطة كأداة قبل الكتابة: اختر مفهومين، ثم ابحث عن
                  العلاقة بينهما في محور من المحاور. إذا لم تجد العلاقة، فذلك
                  أيضًا نتيجة: قد تكون المفاهيم متجاورة دون أن تكون متصلة.
                </p>
              </div>
            </Reveal>
            <Reveal className="span-5" delay={80}>
              <div className="refs-note">
                <span className="eyebrow eyebrow--ar">تمرين صفّي</span>
                <ol className="prose" style={{ paddingInlineStart: "1.1rem", marginTop: "0.6rem" }}>
                  <li>اختر ثلاث عقد واكتب جملة تربط بينها.</li>
                  <li>ابحث عن فيلسوف يعترض على هذه الجملة.</li>
                  <li>أعد رسم الخريطة من وجهة نظره.</li>
                </ol>
                <p style={{ marginTop: "1rem" }}>
                  الهدف ليس خريطة واحدة صحيحة، بل أن تكتشف أن لكل فيلسوف خريطته.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="shell">
          <Reveal>
            <SectionHead
              eyebrow="من الخريطة إلى النص"
              title="طبّق المفاهيم في المحاور"
              lede="كل محور يعالج مجموعة من هذه العقد؛ ابدأ من المحور الأقرب إلى سؤالك."
            />
          </Reveal>
          <div className="axis-nav mt-md" role="list">
            {AXES.map((axis) => (
              <Link
                role="listitem"
                key={axis.slug}
                href={`/axis/${axis.slug}`}
                className="axis-nav__item"
              >
                <span className="axis-nav__num">المحور {axis.num}</span>
                <span className="axis-nav__title">{axis.title}</span>
                <span>{axis.question}</span>
              </Link>
            ))}
          </div>
          <div className="mt-lg">
            <Link href="/glossary" className="btn btn--gold">
              <span>المعجم الكامل</span>
              <ArrowLeft className="btn__arrow" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
