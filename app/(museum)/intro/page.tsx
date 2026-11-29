import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, Plate, PullQuote, SectionHead, TextLink } from "@/components/ui";
import { ArrowLeft, CompassIcon } from "@/components/icons";
import { AXES } from "@/lib/content/axes";

export const metadata: Metadata = {
  title: "مقدمة: مفهوم الرغبة",
  description:
    "ما الرغبة؟ ما معناها الفلسفي؟ وكيف تختلف عن الحاجة؟ مقدمة تحدد المفاهيم وتفتح الأسئلة المركزية الثلاثة لدرس الرغبة.",
  alternates: { canonical: "/intro" },
};

const TENSIONS = [
  {
    num: "01",
    title: "النقص أم الفيض؟",
    text:
      "أهي الرغبة ثقبًا في الكائن يدفعه إلى ملئه، أم قوة زائدة تدفعه إلى الخلق والتجاوز؟ من أفلاطون وشوبنهاور إلى سبينوزا ونيتشه، يختلف الجواب، ويختلف معه معنى الحياة نفسها.",
  },
  {
    num: "02",
    title: "السيادة أم الانقياد؟",
    text:
      "هل نملك إرادة تحكم رغباتنا، أم أن رغباتنا أعمق من وعينا وأسبق من قراراتنا؟ بين أرسطو وفرويد وسارتر، تتبدّل صورة الإنسان السيّد لنفسه.",
  },
  {
    num: "03",
    title: "الإشباع أم المعنى؟",
    text:
      "هل السعادة نتيجة طبيعية لإشباع الرغبات، أم أن الإشباع يفتح رغبة جديدة؟ وهل يمكن أن تكون السعادة علاقة بالرغبة لا نهاية لها؟",
  },
];

export default function IntroPage() {
  return (
    <>
      <PageHero
        eyebrow="الفصل الأول · Introduction"
        title={
          <>
            مفهوم <em>الرغبة</em>
          </>
        }
        lede="قبل أن نحكم على الرغبة، علينا أن نعرف ما نتكلّم عنه: حالة نفسية؟ حاجة جسدية؟ قوة كونية؟ نقص؟ أم فيض؟ هذه المقدمة تحدّد المفاهيم، وتفتح الأسئلة التي سيعالجها المعرض."
        image="/images/art/lack.webp"
        imageAlt="يدان تحملان إناءً خزفيًّا متشققًا في ضوء ذهبي خافت"
        aside={[
          { label: "المدة المقترحة", value: "قراءة ١٢ دقيقة" },
          { label: "المفاهيم الأساسية", value: "الرغبة · الحاجة · النقص · اللذة · السعادة" },
          { label: "فلاسفة المقدمة", value: "أفلاطون · أرسطو · أبيقور · سبينوزا" },
        ]}
      />

      {/* definitions */}
      <section className="section">
        <div className="shell">
          <div className="grid12" style={{ alignItems: "start" }}>
            <Reveal className="span-7" as="article">
              <span className="eyebrow">ما الرغبة؟ · What is desire?</span>
              <h2 className="section-head__title" style={{ marginBlock: "1rem 1.4rem" }}>
                الرغبة ليست شيئًا واحدًا
              </h2>
              <div className="prose">
                <p className="lead">
                  في أبسط تعريف، الرغبة نزوع واعٍ نحو شيء نتصوّره جاذبًا أو
                  خيرًا. لكن هذا التعريف يخفي تنوّعًا هائلًا: نرغب في الماء
                  لأننا عطشى، وفي وجه لأننا نحبّه، وفي مكانة لأننا نخاف أن
                  نُنسى، وفي معرفة لأننا لا نحتمل الجهل.
                </p>
                <p>
                  الفلسفة لا تسأل فقط «ماذا نرغب؟»، بل «ما هي بنية الرغبة
                  نفسها؟». هل هي شعور؟ حكم؟ دافع؟ علاقة بموضوع غائب؟ وهل يمكن
                  أن نرغب في شيء لا نعرفه؟ هذه الأسئلة ليست تجريدًا بلا ثمرة:
                  الجواب عنها يحدّد كيف نفهم التربية والأخلاق والسعادة.
                </p>
                <p>
                  من هنا تنشأ الحاجة إلى التمييز بين الرغبة والحاجة. الحاجة
                  نقص محدود بموضوعه: الماء يزيل العطش، والطعام يزيل الجوع،
                  والدفء يزيل البرد. أما الرغبة فتعمل بمنطق آخر: بعد أن يزول
                  العطش، قد نشتهي «شيئًا باردًا» لا لأننا عطشى، بل لأن
                  الصورة واللذة والآخرين يدفعوننا. الرغبة تُنتج نفسها من جديد.
                </p>
                <h3>ثلاث كلمات لا تترادف</h3>
                <ul>
                  <li>
                    <strong>الشهوة</strong> (epithymia): نزوع حسّي مباشر، قريب من
                    الحاجة الجسدية، عند أفلاطون وأرسطو.
                  </li>
                  <li>
                    <strong>الإيروس</strong> (eros): شوق، حبّ، توجّه إلى ما هو
                    جميل أو كامل؛ عند أفلاطون قوة صاعدة من الحسّ إلى الفكرة.
                  </li>
                  <li>
                    <strong>الإرادة</strong> (volonté): قدرة على توجيه الفعل أو
                    الامتناع؛ قد تتفق مع الرغبة أو تصطدم بها.
                  </li>
                </ul>
                <p>
                  هذه التمييزات ليست ترفًا لغويًّا. هي الطريقة التي تحمي بها
                  الفلسفة السؤال من الخلط: لا يمكن أن نحكم على «الرغبة» بالعموم
                  قبل أن نعرف أيّ رغبة نتكلّم عنها.
                </p>
              </div>
            </Reveal>

            <Reveal className="span-5" delay={120}>
              <aside className="statement__aside" style={{ position: "sticky", top: "calc(var(--header-h) + 2rem)" }}>
                <dl>
                  <div>
                    <dt>الرغبة</dt>
                    <dd>
                      نزوع نحو موضوع نتصوّره جاذبًا، يشعر به الذات كحاجة إلى
                      تحصيل ما تفتقده أو الحفاظ على ما تخشى فقده.
                    </dd>
                  </div>
                  <div>
                    <dt>الحاجة</dt>
                    <dd>
                      نقص حيوي محدود بموضوعه، يُسدّ فيعود التوازن. تُشبع بالضرورة،
                      لا بالاختيار.
                    </dd>
                  </div>
                  <div>
                    <dt>النقص</dt>
                    <dd>
                      البنية التي تفسّر الرغبة عند أفلاطون وشوبنهاور وسارتر: لا
                      رغبة إلا حيث يوجد غياب.
                    </dd>
                  </div>
                  <div>
                    <dt>الإيروس</dt>
                    <dd>
                      عند أفلاطون: قوة وسطى بين الفقر والوفرة، تدفع من الحسّ إلى
                      الفكرة ومن الفرد إلى الجميل في ذاته.
                    </dd>
                  </div>
                </dl>
              </aside>
            </Reveal>
          </div>

          <div className="mt-lg" style={{ maxWidth: "62rem" }}>
            <Plate
              src="/images/art/need-and-mirror.webp"
              alt="كأس ماء ومرآة مذهّبة فارغة على حافة حجرية في ضوء ذهبي"
              caption="الحاجة تطلب ما يُسدّ، والرغبة تطلب ما لا تُدرك حدوده: كأس ومرآة في فضاء واحد."
              source="عمل مفاهيمي أصلي"
              index="لوحة 00"
              width={1600}
              height={1200}
            />
          </div>
        </div>
      </section>

      {/* why a problem */}
      <section className="section section--tight" style={{ borderBlock: "1px solid var(--line)" }}>
        <div className="shell">
          <Reveal>
            <SectionHead
              eyebrow="لماذا الرغبة مشكلة فلسفية؟"
              title="لأنها تمسّ ثلاثة أسئلة لا مفرّ منها"
              lede="الرغبة ليست موضوعًا دراسيًّا منعزلًا؛ إنها نقطة تقاطع بين علم النفس والأخلاق والميتافيزيقا."
            />
          </Reveal>

          <div className="mt-lg">
            {TENSIONS.map((item, index) => (
              <Reveal key={item.num} delay={index * 90}>
                <article className="position">
                  <div className="position__head">
                    <span className="axis-index__num" style={{ fontSize: "clamp(2rem,1.4rem+2vw,3rem)" }}>
                      {item.num}
                    </span>
                    <h3 className="position__name">{item.title}</h3>
                  </div>
                  <div className="position__body">
                    <p>{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* central questions */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHead
              eyebrow="الأسئلة المركزية"
              title="ثلاثة أسئلة، ثلاثة محاور"
              lede="سيعالج كل محور سؤالًا واحدًا، مع مواقف فلاسفة ونقود واختبار قصير."
              center
            />
          </Reveal>

          <div className="axis-nav mt-lg" role="list">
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
        </div>
      </section>

      {/* quote */}
      <section className="section section--tight">
        <div className="shell shell--narrow">
          <Reveal>
            <PullQuote
              text="من يرغب في شيء يرغب فيه وهو لا يملكه… فالرغبة إذن تتعلّق بما يغيب."
              original="Everyone who desires desires what he does not have…"
              source="أفلاطون، المأدبة، 200هـ"
              large
            />
          </Reveal>
        </div>
      </section>

      {/* method / guide */}
      <section className="section">
        <div className="shell">
          <div className="grid12" style={{ alignItems: "start", gap: "var(--gap)" }}>
            <div style={{ gridColumn: "span 6" }}>
              <span className="eyebrow">كيف تقرأ هذا المتحف؟</span>
              <h2 className="section-head__title" style={{ marginBlock: "1rem 1.2rem" }}>
                أربع طرق للزيارة
              </h2>
              <ol className="timeline" style={{ marginTop: "1rem" }}>
                <li className="timeline__row">
                  <span className="timeline__date">01</span>
                  <span className="timeline__who">من المفهوم</span>
                  <span className="timeline__what">
                    ابدأ بالمقدمة، ثم الوضعية المشكلة، ثم المحاور بالترتيب.
                  </span>
                </li>
                <li className="timeline__row">
                  <span className="timeline__date">02</span>
                  <span className="timeline__who">من السؤال</span>
                  <span className="timeline__what">
                    ادخل مباشرة إلى المحور الذي يهمّك، ثم ارجع إلى المكتبة.
                  </span>
                </li>
                <li className="timeline__row">
                  <span className="timeline__date">03</span>
                  <span className="timeline__who">من الفيلسوف</span>
                  <span className="timeline__what">
                    اختر فيلسوفًا من المكتبة، ثم قارنه بغيره في صفحة المقارنات.
                  </span>
                </li>
                <li className="timeline__row">
                  <span className="timeline__date">04</span>
                  <span className="timeline__who">من الفصل</span>
                  <span className="timeline__what">
                    استعمل وضع العرض للانتقال بين المحاور مع ملاحظات للمدرّس.
                  </span>
                </li>
              </ol>
              <div style={{ marginTop: "1.8rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
                <Link href="/problem" className="btn btn--gold">
                  <span>الوضعية المشكلة</span>
                  <ArrowLeft className="btn__arrow" />
                </Link>
                <Link href="/map" className="btn">
                  <CompassIcon />
                  <span>الخريطة المفاهيمية</span>
                </Link>
              </div>
            </div>

            <div style={{ gridColumn: "span 6" }}>
              <div className="refs-note">
                <span className="eyebrow eyebrow--ar">ملاحظة منهجية</span>
                <p>
                  <b>الاقتباسات:</b> كل اقتباس في هذا المعرض مذكور بموضعه في النص
                  الأصلي (كتاب، مقال، فقرة، صفحة عند الإمكان)، مع النص الأجنبي حين
                  يكون قصيرًا. العربية ترجمة أُعدّت للعرض، وليست نقلًا عن ترجمة
                  عربية منشورة إلا إذا ذُكر خلاف ذلك.
                </p>
                <p>
                  <b>التأويل:</b> حين نقدّم قراءة تفسيرية، نذكر أنها قراءة، ونفرّق
                  بينها وبين ما يقوله النص صراحةً. لا ننسب إلى فيلسوف ما لم يقله.
                </p>
                <p>
                  <b>الصور:</b> صور الفلاسفة تاريخية (تماثيل، لوحات، صور
                  فوتوغرافية). الأعمال المفاهيمية الأخرى أُنتجت خصيصًا لهذا
                  المعرض، ولا تُقدَّم بوصفها وثائق تاريخية.
                </p>
                <p>
                  <b>الحدود:</b> هذا عمل تعليمي لا موسوعة. لمن يريد التعمّق، في
                  صفحة <Link href="/references">المراجع</Link> قائمة بالنصوص
                  الأصلية والمداخل الموسوعية والدراسات.
                </p>
              </div>
              <p className="small text-muted" style={{ marginTop: "1.2rem" }}>
                آخر تحديث للمحتوى: نوفمبر ٢٠٢٦.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="shell">
        <Reveal>
          <div className="row-between" style={{ paddingBlock: "2rem", borderTop: "1px solid var(--line)" }}>
            <p className="text-muted small" style={{ maxWidth: "48ch" }}>
              الخطوة التالية: وضعية مشكلة تضعك في قلب السؤال، لا في مقعد
              المتفرّج.
            </p>
            <TextLink href="/problem">انتقل إلى الوضعية المشكلة</TextLink>
          </div>
        </Reveal>
      </div>
    </>
  );
}
