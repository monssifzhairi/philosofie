import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { Plate, SectionHead, TextLink } from "@/components/ui";
import { ArrowLeft, CompassIcon, PresentIcon } from "@/components/icons";
import { AXES } from "@/lib/content/axes";
import { PHILOSOPHERS } from "@/lib/content/philosophers";

export const metadata: Metadata = {
  title: "الرغبة · THE DESIRE — متحف فلسفي رقمي",
  description:
    "متحف فلسفي رقمي يستكشف مفهوم الرغبة: الوضعية المشكلة، الرغبة والحاجة، الرغبة والإرادة، الرغبة والسعادة، مع مكتبة فلاسفة ومعجم ووضع عرض للفصل.",
  alternates: { canonical: "/" },
};

const AXIS_IMAGES = [
  "/images/art/need-and-mirror.webp",
  "/images/art/will-threads.webp",
  "/images/art/pleasure-figs.webp",
];

const AXIS_ALTS = [
  "كأس ماء ومرآة مذهّبة فارغة في ضوء ذهبي داخل فضاء أسود",
  "جسد إنساني تشدّه خيوط ذهبية في قاعة معتمة",
  "طاسة تين وكأس ماء على طاولة حجرية في ضوء دافئ",
];

const AXIS_INTROS = [
  "نبدأ من السؤال الأكثر بداهة: إذا كانت الرغبة نقصًا، أفلا تكون مجرّد حاجة؟ الحاجة تُسدّ، لكن الرغبة تتجدّد. لماذا؟",
  "لا نختار رغباتنا الأولى، لكننا نختار ما نفعله بها. بين اللاوعي والحرية، أين تقع سيادتنا على أنفسنا؟",
  "نحصل على ما نريد، ثم يخفت الفرح. هل المشكلة في الرغبة، أم في تصوّرنا للسعادة؟",
];

export default function HomePage() {
  return (
    <>
      {/* ---------------- hero ---------------- */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__media" aria-hidden="true">
          <img
            src="/images/art/hero-desire.webp"
            alt="شخص يقف في قاعة مظلمة رافعًا يده نحو شعاع ضوء ذهبي"
            width={2200}
            height={1238}
          />
        </div>
        <div className="hero__scrim" aria-hidden="true" />

        <div className="shell hero__inner">
          <div className="hero__content">
            <p className="hero__eyebrow">
              <i aria-hidden="true" />
              <span className="hero__eyebrow-ar">متحف فلسفي رقمي</span>
              <span className="hero__eyebrow-en">An Immersive Exhibition</span>
            </p>

            <h1 className="hero__title" id="hero-title">
              الرغبة
              <span aria-hidden="true">The Desire</span>
            </h1>

            <p className="hero__lead">
              ليست الرغبة شيئًا نملكه؛ إنها القوة التي تدفعنا إلى ما ليس عندنا.
              في هذا المعرض نسأل: <b>ما الذي نريده فعلًا حين نريد؟</b>
            </p>

            <div className="hero__actions">
              <Link href="/problem" className="btn btn--gold">
                <span>ادخل التجربة الفلسفية</span>
                <ArrowLeft className="btn__arrow" />
              </Link>
              <Link href="/intro" className="btn">
                <span>ابدأ من المفهوم</span>
              </Link>
            </div>

            <p className="hero__meta">
              <span>أربعة فصول</span>
              <span>ثلاثة محاور</span>
              <span>تسعة فلاسفة</span>
              <span>قراءة ٦٠ دقيقة</span>
            </p>
          </div>
        </div>

        <span className="hero__rail" aria-hidden="true">
          Desire · Need · Will · Happiness
        </span>

        <span className="scroll-cue" aria-hidden="true">
          <span className="scroll-cue__line" />
          انزل للاستكشاف
        </span>
      </section>

      {/* ---------------- statement ---------------- */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <div className="statement">
              <div>
                <span className="eyebrow">بيان المتحف · Statement</span>
                <p className="statement__text" style={{ marginTop: "1.4rem" }}>
                  الرغبة ليست عيبًا في الإنسان، ولا مجرّد شهوة. إنها الطريقة التي
                  يصنع بها الإنسان نفسه: <em>بما يشتاق إليه</em>، وبما يرفض أن
                  يكتفي به، وبما يخاف أن يفقده.
                </p>
                <p className="text-muted" style={{ marginTop: "1.4rem", maxWidth: "46ch" }}>
                  هذا المعرض لا يقدّم وصفة للسعادة، بل يعرض كيف فكّر الفلاسفة في
                  الرغبة: من أفلاطون إلى سارتر، ومن النقص إلى الاعتراف. ثلاثة
                  محاور، ووضعية مشكلة واحدة، وسؤال لا يُغلق.
                </p>
              </div>

              <aside className="statement__aside">
                <dl>
                  <div>
                    <dt>المادة</dt>
                    <dd>درس الرغبة في الفلسفة — مستوى الباكالوريا</dd>
                  </div>
                  <div>
                    <dt>البناء</dt>
                    <dd>وضعية مشكلة · ثلاثة محاور · خاتمة تركيبية</dd>
                  </div>
                  <div>
                    <dt>المراجع</dt>
                    <dd>نصوص أصلية وترجمات أكاديمية، مع الإحالة إلى المواضع</dd>
                  </div>
                  <div>
                    <dt>الصور</dt>
                    <dd>صور تاريخية للفلاسفة، وأعمال مفاهيمية أُنتجت للمعرض</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- axes ---------------- */}
      <section className="section section--flush-top">
        <div className="shell">
          <Reveal>
            <div className="row-between" style={{ marginBottom: "2rem" }}>
              <SectionHead
                eyebrow="المحاور الثلاثة · The Three Axes"
                title="ثلاثة أبواب إلى السؤال نفسه"
              />
              <TextLink href="/intro">اقرأ المقدمة كاملة</TextLink>
            </div>
          </Reveal>

          {AXES.map((axis, index) => (
            <Reveal key={axis.slug}>
              <article
                className={`axis-spread${index % 2 === 1 ? " axis-spread--flip" : ""}`}
              >
                <div className="axis-spread__media">
                  <Plate
                    src={AXIS_IMAGES[index] ?? AXIS_IMAGES[0]!}
                    alt={AXIS_ALTS[index] ?? ""}
                    caption={`مدخل إلى ${axis.title}`}
                    source="عمل مفاهيمي أصلي"
                    index={`محور ${axis.num}`}
                    width={index === 1 ? 1100 : 1600}
                    height={index === 1 ? 1255 : 1200}
                  />
                </div>
                <div className="axis-spread__body">
                  <span className="eyebrow eyebrow--ar">
                    المحور {axis.num} · {axis.readingTime}
                  </span>
                  <h3 className="axis-spread__title">
                    <Link href={`/axis/${axis.slug}`}>{axis.title}</Link>
                  </h3>
                  <p className="axis-spread__question">{axis.question}</p>
                  <p className="axis-spread__lede">{AXIS_INTROS[index]}</p>
                  <div>
                    <Link href={`/axis/${axis.slug}`} className="text-link">
                      <span>ادخل المحور</span>
                      <ArrowLeft />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- problem band ---------------- */}
      <section className="problem-band" aria-labelledby="problem-title">
        <div className="problem-band__media" aria-hidden="true">
          <img
            src="/images/art/museum-hall.webp"
            alt="قاعة متحف فارغة يقطعها شعاع ضوء ذهبي، وفي عمقها تمثال رخامي"
            width={1920}
            height={1080}
          />
        </div>
        <div className="shell problem-band__inner">
          <div>
            <span className="eyebrow">الوضعية المشكلة · Problem Situation</span>
            <h2 className="problem-band__title" id="problem-title">
              غرفة السكينة
            </h2>
            <p className="problem-band__text">
              بعد سنوات من السعي، يتحقّق ما أردت. ثم يأتي الفراغ. وفي تلك الليلة
              يُعرض عليك أن تُوقف القدرة على الرغبة… إلى الأبد. أربع جولات، لا
              جواب صحيح فيها، لكن لكل خيار ثمن.
            </p>
            <div style={{ marginTop: "1.4rem" }}>
              <Link href="/problem" className="btn btn--solid">
                <span>ابدأ الجولات</span>
                <ArrowLeft className="btn__arrow" />
              </Link>
            </div>
          </div>

          <ol className="problem-band__steps">
            <li className="problem-band__step">
              <span>01</span>
              <span>العرض: هل تقبل السكينة بلا رغبة؟</span>
            </li>
            <li className="problem-band__step">
              <span>02</span>
              <span>الشاشة: أيّ الرغبات رغبتك؟</span>
            </li>
            <li className="problem-band__step">
              <span>03</span>
              <span>الشرط: هل تقبل أن تنسى أنك اخترت؟</span>
            </li>
            <li className="problem-band__step">
              <span>04</span>
              <span>العودة: ماذا تختار الآن؟</span>
            </li>
          </ol>
        </div>
      </section>

      {/* ---------------- philosopher rail ---------------- */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <div className="row-between" style={{ marginBottom: "2rem" }}>
              <SectionHead
                eyebrow="مكتبة الفلاسفة · The Library"
                title="تسعة أصوات، وسؤال واحد"
                lede="ملفّات كاملة: السيرة، الموقف، الحجج، صلته بالمحاور، الأعمال، والمراجع. الصور تاريخية، لا مولّدة."
              />
              <TextLink href="/philosophers">زيارة المكتبة</TextLink>
            </div>
          </Reveal>

          <Reveal>
            <div className="phil-rail">
              {PHILOSOPHERS.map((philosopher, index) => (
                <Link
                  key={philosopher.slug}
                  href={`/philosophers/${philosopher.slug}`}
                  className="phil-rail__item"
                >
                  <span className="phil-rail__media">
                    <img
                      src={philosopher.portrait}
                      alt={philosopher.portraitAlt}
                      width={1000}
                      height={1250}
                      loading="lazy"
                    />
                    <span className="phil-rail__num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="phil-rail__name">{philosopher.name}</span>
                  <span className="phil-rail__dates">{philosopher.dates}</span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- quote ---------------- */}
      <section className="quote-stage" aria-label="اقتباس">
        <img
          className="quote-stage__bg"
          src="/images/art/lack.webp"
          alt=""
          aria-hidden="true"
          width={1100}
          height={1375}
          loading="lazy"
        />
        <div className="shell quote-stage__inner">
          <span className="quote-stage__mark" aria-hidden="true">
            »
          </span>
          <blockquote className="quote-stage__text">
            «نحن لا نشتاق إلى شيء لأننا نحكم بأنه خير؛ بل نحكم بأنه خير لأننا
            نشتاق إليه.»
          </blockquote>
          <p className="quote-stage__source">
            سبينوزا · الأخلاق، الجزء الثالث، القضية 9 — ترجمة أُعدّت لهذا المعرض
          </p>
        </div>
      </section>

      {/* ---------------- map teaser ---------------- */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <div className="map-teaser">
              <div>
                <span className="eyebrow">الخريطة المفاهيمية · Concept Map</span>
                <h2 className="section-head__title" style={{ marginBlock: "1rem" }}>
                  ثمانية مفاهيم، وطريق واحد
                </h2>
                <p className="text-muted" style={{ lineHeight: 1.95, maxWidth: "42ch" }}>
                  الرغبة لا تُفهم وحدها. إنها عقدة في شبكة: الحاجة، النقص،
                  الإرادة، الحرية، اللذة، الإشباع، السعادة. اضغط أي مفهوم لتفتح
                  معناه، فلاسفته، وصلته بالمحاور.
                </p>
                <div style={{ marginTop: "1.6rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
                  <Link href="/map" className="btn btn--gold">
                    <CompassIcon />
                    <span>افتح الخريطة التفاعلية</span>
                  </Link>
                  <Link href="/glossary" className="btn">
                    <span>المعجم الفلسفي</span>
                  </Link>
                </div>
              </div>

              <div className="map-teaser__figure" aria-hidden="true">
                <svg viewBox="0 0 400 400" role="presentation">
                  <g stroke="rgba(201,168,98,0.35)" strokeWidth="0.8">
                    <line x1="200" y1="200" x2="200" y2="70" />
                    <line x1="200" y1="200" x2="310" y2="120" />
                    <line x1="200" y1="200" x2="320" y2="240" />
                    <line x1="200" y1="200" x2="250" y2="330" />
                    <line x1="200" y1="200" x2="120" y2="300" />
                    <line x1="200" y1="200" x2="82" y2="200" />
                    <line x1="200" y1="200" x2="120" y2="90" />
                  </g>
                  <g fill="none" stroke="rgba(242,238,230,0.28)">
                    <circle cx="200" cy="200" r="44" />
                    <circle cx="200" cy="70" r="24" />
                    <circle cx="310" cy="120" r="24" />
                    <circle cx="320" cy="240" r="24" />
                    <circle cx="250" cy="330" r="24" />
                    <circle cx="120" cy="300" r="24" />
                    <circle cx="82" cy="200" r="24" />
                    <circle cx="120" cy="90" r="24" />
                  </g>
                  <circle cx="200" cy="200" r="44" fill="rgba(201,168,98,0.14)" stroke="#c9a862" />
                  <g fill="#f2eee6" fontFamily="IBM Plex Sans Arabic, sans-serif" fontSize="13" textAnchor="middle">
                    <text x="200" y="205">الرغبة</text>
                    <text x="200" y="75">الحاجة</text>
                    <text x="310" y="125">الإرادة</text>
                    <text x="320" y="245">الحرية</text>
                    <text x="250" y="335">السعادة</text>
                    <text x="120" y="305">اللذة</text>
                    <text x="82" y="205">الإشباع</text>
                    <text x="120" y="95">النقص</text>
                  </g>
                </svg>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- closing ---------------- */}
      <section className="closing">
        <div className="closing__media" aria-hidden="true">
          <img
            src="/images/art/happiness-horizon.webp"
            alt="شخص يقف على شرفة حجرية أمام أفق ذهبي عند الفجر"
            width={1920}
            height={1080}
            loading="lazy"
          />
        </div>
        <div className="shell closing__inner">
          <span className="eyebrow">نهاية الرحلة · بداية السؤال</span>
          <h2 className="closing__title">
            لا نخرج من المعرض بجواب، بل بسؤال أدقّ.
          </h2>
          <p className="closing__text">
            بعد المحاور الثلاثة، تعود إلى السؤال الأول: ما الذي تريده فعلًا حين
            تريد؟ الخاتمة تجمع الخيوط، ولا تُغلقها.
          </p>
          <div className="closing__actions">
            <Link href="/conclusion" className="btn btn--gold">
              <span>اقرأ الخاتمة</span>
              <ArrowLeft className="btn__arrow" />
            </Link>
            <Link href="/presentation" className="btn">
              <PresentIcon />
              <span>وضع العرض للفصل</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
