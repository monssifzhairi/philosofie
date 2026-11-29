import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, SectionHead, TextLink } from "@/components/ui";
import ProblemExperience from "@/components/ProblemExperience";
import { ArrowLeft } from "@/components/icons";
import { PROBLEM_INTRO } from "@/lib/content/problem";

export const metadata: Metadata = {
  title: "الوضعية المشكلة: غرفة السكينة",
  description:
    "تجربة فكرية في أربع جولات: ماذا لو أُتيح لك أن تُوقف القدرة على الرغبة؟ مواقف فلسفية حقيقية، بلا جواب صحيح، وبلا قياس للشخصية.",
  alternates: { canonical: "/problem" },
};

const METHOD = [
  {
    num: "01",
    title: "الوقائع",
    text:
      "ما الذي يحدث في الوضعية؟ شخص حقّق ما أراد، ثم شعر بالفراغ، فعُرض عليه إلغاء الرغبة. الوقائع ليست تفاصيل القصة، بل عناصر التناقض: الإشباع يولّد فراغًا، والسكينة الموعودة تعني موت الشوق.",
  },
  {
    num: "02",
    title: "الإشكال",
    text:
      "الإشكال ليس سؤالًا عامًّا عن الرغبة، بل توتّر بين جوابين: الرغبة مصدر معاناة فينبغي إلغاؤها، أو الرغبة مصدر حياة فلا ينبغي إلغاؤها. المطلوب صياغة هذا التوتّر بدقّة، لا حلّه بسرعة.",
  },
  {
    num: "03",
    title: "الأسئلة",
    text:
      "من الإشكال تتفرّع أسئلة: هل السعادة غياب الألم أم اكتمال الحياة؟ هل الرغبة نقص أم قوة؟ هل يمكن أن نختار رغباتنا؟ هذه الأسئلة هي عقدة المحاور الثلاثة التي ستزورها بعد التجربة.",
  },
];

export default function ProblemPage() {
  return (
    <>
      <PageHero
        eyebrow="00 · الوضعية المشكلة"
        title={
          <>
            غرفة <em>السكينة</em>
          </>
        }
        lede={PROBLEM_INTRO.lede}
        image="/images/art/museum-hall.webp"
        imageAlt="قاعة متحف فارغة يقطعها شعاع ضوء، وفي عمقها تمثال رخامي"
        aside={[
          { label: "النوع", value: "تجربة فكرية تعليمية" },
          { label: "البنية", value: "أربع جولات · قرار ثم قراءة فلسفية" },
          { label: "المطلوب", value: "أن تختار، ثم أن تسأل: لماذا اخترت؟" },
          { label: "تنبيه", value: "ليست لعبة، ولا اختبار شخصية" },
        ]}
      >
        <div className="facts" style={{ marginTop: "0.4rem" }}>
          <span className="fact-tag">بلا نتيجة نهائية</span>
          <span className="fact-tag">مواقف مستندة إلى نصوص</span>
          <span className="fact-tag">لكل خيار ثمن</span>
        </div>
      </PageHero>

      <section className="section section--flush-top">
        <div className="shell shell--narrow">
          <Reveal>
            <div className="frame-quote">
              <p>
                «{PROBLEM_INTRO.frame[0]}»
              </p>
            </div>
            <p className="text-muted" style={{ marginTop: "1.2rem", lineHeight: 1.95 }}>
              {PROBLEM_INTRO.frame[1]} {PROBLEM_INTRO.frame[2]}
            </p>
            <p className="fineprint" style={{ marginTop: "1.2rem" }}>
              {PROBLEM_INTRO.caution}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="shell">
          <Reveal>
            <ProblemExperience />
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="shell">
          <Reveal>
            <SectionHead
              eyebrow="بعد التجربة · After the Experiment"
              title="ما الذي فعلته الآن، فلسفيًّا؟"
              lede="الوضعية المشكلة ليست قصة تُقرأ، بل بناء ثلاثي: وقائع تُشكّل توتّرًا، وإشكال يُصاغ بدقّة، وأسئلة تتفرّع عنه. هذا ما ستحتاجه في تحليلك."
            />
          </Reveal>

          <div className="grid12 mt-lg">
            {METHOD.map((item, index) => (
              <Reveal key={item.num} className="span-4" delay={index * 80}>
                <article className="method-card">
                  <span className="method-card__num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="grid12 mt-lg" style={{ alignItems: "start" }}>
            <Reveal className="span-6">
              <div className="prose">
                <h3>كيف تستثمر التجربة في تحليل مكتوب؟</h3>
                <p>
                  ابدأ من الوقائع لا من التعريف. صف ما يحدث في «غرفة السكينة»
                  بوصفه مفارقة: كلما اقترب الإنسان من الإشباع، ابتعد عنه
                  الإحساس بالمعنى. ثم صُغ الإشكال بصيغة توتّر: «إذا كانت الرغبة
                  سبب المعاناة، فهل التخلّص منها هو الحل؟ أم أن إلغاءها يُلغي
                  ما يجعل الحياة حياة؟».
                </p>
                <p>
                  بعد ذلك، لا تكتفِ برأيك الشخصي: استدعِ موقفًا فلسفيًّا يبرّر
                  أحد الجوابين، ثم ناقضه بموقف آخر. سؤالك ليس «ما رأيي؟»، بل
                  «أي فرضية تصمد أمام اعتراضات الأطراف الأخرى؟».
                </p>
              </div>
            </Reveal>
            <Reveal className="span-6" delay={100}>
              <div className="refs-note">
                <span className="eyebrow eyebrow--ar">أسئلة للتأمل / لا تُسلَّم</span>
                <ol className="prose" style={{ paddingInlineStart: "1.1rem", marginTop: "0.8rem" }}>
                  <li>هل كان اختيارك في الجولة الأولى قرارًا حرًّا أم تعبيرًا عن خوف؟</li>
                  <li>لو لم يكن في التجربة أي إشباع ممكن، هل تبقى الرغبة مبرَّرة؟</li>
                  <li>هل «السكينة» تشبه السعادة أم الموت؟ وما معيارك في الحكم؟</li>
                  <li>ما الفرق بين أن تُلغى رغبتك، وأن تُلغى قدرتك على الرغبة؟</li>
                </ol>
                <p style={{ marginTop: "1rem" }}>
                  اكتب جوابًا واحدًا في ثلاث جمل، ثم ابحث عن الاقتباس الذي يهدمه.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="row-between mt-lg" style={{ borderTop: "1px solid var(--line)", paddingTop: "1.6rem" }}>
            <p className="text-muted small" style={{ maxWidth: "46ch" }}>
              الآن، بعد أن اختبرت التوتّر، انتقل إلى المحور الأول لتعرف كيف
              فكّر الفلاسفة في حدود الحاجة.
            </p>
            <Link href="/axis/need" className="btn btn--gold">
              <span>المحور الأول: الرغبة والحاجة</span>
              <ArrowLeft className="btn__arrow" />
            </Link>
          </div>
        </div>
      </section>

      <div className="shell" style={{ paddingBottom: "2rem" }}>
        <TextLink href="/intro">العودة إلى المقدمة</TextLink>
      </div>
    </>
  );
}
