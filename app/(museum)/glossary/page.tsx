import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import GlossaryExplorer from "@/components/GlossaryExplorer";
import { PageHero } from "@/components/ui";
import { ArrowLeft, SearchIcon } from "@/components/icons";
import { GLOSSARY } from "@/lib/content/glossary";

export const metadata: Metadata = {
  title: "المعجم الفلسفي",
  description:
    "معجم تفاعلي لأكثر من أربعين مفهومًا في درس الرغبة: الرغبة، الإيروس، الأتاراكسيا، الإرادة، اللذة، الاعتراف، اللاوعي… مع الأصل والفلاسفة والمفاهيم المرتبطة.",
  alternates: { canonical: "/glossary" },
};

export default function GlossaryPage() {
  return (
    <>
      <PageHero
        eyebrow="المعجم · Glossary"
        title={
          <>
            كلمات دقيقة
            <br />
            <em>لأسئلة غامضة</em>
          </>
        }
        lede="الدقّة اللغوية ليست ترفًا فلسفيًّا. كثير من الالتباس في درس الرغبة يعود إلى الخلط بين «الحاجة» و«الرغبة» و«الشهوة» و«الإرادة». هذا المعجم يجمع المفاهيم الأساسية، بأصلها اليوناني أو اللاتيني أو الألماني، وموقف الفلاسفة منها."
        variant="plain"
        aside={[
          { label: "المداخل", value: `${GLOSSARY.length} مفهومًا` },
          { label: "التصنيفات", value: "أساسيات · قوى النفس · ميتافيزيقا وأخلاق · مفاهيم حديثة" },
          { label: "الاستعمال", value: "بحث فوري، وتصفية حسب التصنيف" },
        ]}
      />

      <section className="section section--flush-top">
        <div className="shell">
          <Reveal>
            <GlossaryExplorer />
          </Reveal>

          <div className="row-between mt-lg" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.6rem" }}>
            <p className="fineprint" style={{ maxWidth: "60ch" }}>
              التعريفات صيغت لهذا المعرض باختصار تعليمي، ولا تُغني عن النصوص
              الأصلية. حيث يختلف الفلاسفة في معنى اللفظ نفسه، أشرنا إلى ذلك في
              المدخل وفي صفحة الفيلسوف.
            </p>
            <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
              <Link href="/references" className="btn">
                <SearchIcon />
                <span>المراجع</span>
              </Link>
              <Link href="/map" className="btn btn--gold">
                <span>الخريطة المفاهيمية</span>
                <ArrowLeft className="btn__arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
