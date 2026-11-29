# الرغبة · THE DESIRE

متحف فلسفي رقمي عربي (MSA, RTL) لدرس **الرغبة** في الفلسفة، موجَّه لتلاميذ السنة الثانية باكالوريا ومدرّسي المادة. يعرض المفهوم عبر مقدمة، وضعية مشكلة تفاعلية، ثلاثة محاور، مكتبة تسعة فلاسفة، مختبر مقارنة، خريطة مفاهيم، معجمًا، مراجع، وخاتمة تركيبية — إضافة إلى **وضع عرض** 16:9 للفصل.

A premium, immersive Arabic-first philosophical museum built with Next.js App Router, TypeScript and a hand-written CSS design system.

---

## 1) التشغيل السريع · Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # production build (static, SSG)
npm start          # serve the production build
```

Node ≥ 20 (تم التطوير على Node 22). لا توجد متغيّرات بيئة إلزامية.

| المتغيّر | الوظيفة | الافتراضي |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | أصل الروابط المطلقة (canonical/OG/sitemap/robots) | `https://the-desire.vercel.app` |

---

## 2) الحزمة التقنية · Stack

- **Next.js 16** (App Router, React Server Components, Turbopack dev, static prerender).
- **React 19** + **TypeScript** strict (`noUncheckedIndexedAccess`).
- **CSS** hand-authored design tokens + layout/component/page layers (no utility framework).
- **Framer Motion** for the reading-progress spring (the rest of the motion is CSS, respecting `prefers-reduced-motion`).
- **Fontsource**: Amiri (display, Arabic), IBM Plex Sans Arabic (UI/body), Cormorant Garamond (Latin metadata).

---

## 3) بنية المشروع · Structure

```
app/
  layout.tsx                  # <html dir="rtl">, fonts, base CSS, metadata, OG
  (museum)/
    layout.tsx                # header + scroll progress + footer chrome
    page.tsx                  # /            cinematic homepage
    intro/page.tsx            # /intro       مفهوم الرغبة
    problem/page.tsx          # /problem     الوضعية المشكلة (غرفة السكينة)
    axis/[slug]/page.tsx      # /axis/need · /axis/will · /axis/happiness
    philosophers/page.tsx     # /philosophers
    philosophers/[slug]/page.tsx  # 9 dossiers (SSG)
    comparisons/page.tsx      # /comparisons مختبر المقارنة
    map/page.tsx              # /map         الخريطة المفاهيمية
    glossary/page.tsx         # /glossary    المعجم
    references/page.tsx       # /references  المراجع
    conclusion/page.tsx       # /conclusion  الخاتمة
  presentation/
    layout.tsx                # bare layout (no site chrome)
    page.tsx                  # /presentation — 16:9 deck
  icon.svg · robots.ts · sitemap.ts
components/                   # 13 client/server components (see §5)
lib/content/                  # typed content layer (single source of truth)
styles/                       # tokens · base · layout · components · pages · interactive · presentation
public/images/art/            # 8 conceptual artworks (generated for this project)
public/images/philosophers/   # 9 historical portraits (duotone WebP)
public/og.jpg                 # 1200×630 social card
docs/report.md                # التقرير النهائي
```

Content is fully separated from presentation: pages render typed data from `lib/content/*`, so copy, quotes, glossary entries and slides can be edited without touching JSX.

---

## 4) الصفحات · Routes (27 static pages)

| Route | Content |
| --- | --- |
| `/` | Hero سينمائي، بيان، المحاور الثلاثة، الوضعية المشكلة، شريط الفلاسفة، اقتباس، الخريطة، الخاتمة |
| `/intro` | تعريف الرغبة/الحاجة/الإيروس، الإشكالات الثلاثة، طريقة القراءة، ملاحظة منهجية |
| `/problem` | «غرفة السكينة»: 4 جولات × 3 خيارات، لكل خيار قراءة فلسفية واعتراض |
| `/axis/{need,will,happiness}` | 5–6 أقسام لكل محور + خلاصة + اختبار 3 أسئلة + معارض |
| `/philosophers` | فهرس 9 بطاقات |
| `/philosophers/{slug}` | سيرة، موقف، 3 حجج، اقتباس موثّق، أعمال، تأثيرات، مراجع، تنقّل |
| `/comparisons` | مختبر تفاعلي (فيلسوفان × محور) + 4 مقارنات تحريرية |
| `/map` | 8 عقد مفاهيمية تفاعلية + لوحة تفاصيل |
| `/glossary` | 41 مصطلحًا، بحث فوري وتصفية بـ4 تصنيفات |
| `/references` | 51 مرجعًا في 4 مجموعات + مصادر الصور + منهج التوثيق |
| `/conclusion` | تركيب المحاور، حدود التحليل، أسئلة مفتوحة |
| `/presentation` | 18 شريحة 16:9، تنقّل لوحة مفاتيح، ملاحظات مدرّس، شريط تقدّم |

---

## 5) المكوّنات التفاعلية · Interactive components

| Component | Behaviour |
| --- | --- |
| `SiteHeader` | شريط علوي يتقلّص عند التمرير؛ قائمة كاملة (dialog) مع حبس التركيز و`Esc` و`aria-current` |
| `ScrollProgress` | شريط تقدّم قراءة (Framer Motion spring) |
| `Reveal` | ظهور تدريجي عند الدخول (IntersectionObserver، fallback للطباعة/reduced-motion) |
| `ProblemExperience` | 4 جولات، قراءة بعد كل خيار، حصيلة المحاور، إعادة البدء |
| `Quiz` | 3 أسئلة/محور، تصحيح فوري + شرح + مرجع، إعادة في النهاية |
| `ConceptMap` | 8 عقد SVG قابلة للنقر/لوحة المفاتيح + لوحة تفاصيل |
| `ComparisonLab` | اختيار فيلسوفين ومحور، 3 طبقات (خلاصة/حجّة/حدّ) |
| `GlossaryExplorer` | بحث + تصفية بالتصنيفات + عدّاد نتائج |
| `PresentationDeck` | ←/→، PgUp/PgDn، Space، Home/End، F، N، H، Esc |

### Presentation controls

| Key | Action |
| --- | --- |
| `←` / `Space` / `PageDown` | الشريحة التالية |
| `→` / `PageUp` | الشريحة السابقة |
| `Home` / `End` | الأولى / الأخيرة |
| `F` | ملء الشاشة |
| `N` | ملاحظات المدرّس |
| `H` | إخفاء أدوات العرض |
| `Esc` | إنهاء العرض |

The stage is sized as `min(100vw, (100svh − 58px) × 16/9)` and all typography uses container query units (`cqw`), so 1366×768 and 1920×1080 compose identically and the control bar never overlaps slide content.

---

## 6) نظام التصميم · Design system

- **Palette**: charcoal `#0a0a0a` / ink layers, ivory `#f2eee6`, gold `#c9a862`, hairline rules; zero border-radius.
- **Type**: fluid scale in `styles/tokens.css`; Amiri for display, IBM Plex Sans Arabic for reading, Cormorant for Latin metadata; full RTL with `dir="rtl"`.
- **Layout**: 12-column editorial grid, `--shell` max 1480, asymmetric spreads (alternating axis layouts), full-bleed quote stage, no repeated card grids.
- **Motion**: opacity/translate reveals, fill-up button hovers, header shrink, spring progress; all disabled or neutralised under `prefers-reduced-motion`.
- **Print**: reveals forced visible, chrome hidden.

---

## 7) قواعد التحرير والتوثيق · Editorial rules

1. **الاقتباسات**: كل اقتباس مباشر مذكور بموضعه (كتاب/جزء/فقرة أو Stephanus). الترجمة العربية صيغت للعرض، ويُعرض النص الأصلي القصير حيث توفّر.
2. **الصياغة التركيبية**: القراءات التركيبية (مثل مقاطع الخاتمة) موسومة صراحةً بأنها «صياغة تركيبية لهذا المعرض»، لا تُنسب إلى فيلسوف.
3. **الصور**: صور الفلاسفة التسعة تاريخية (تماثيل/لوحات/صور فوتوغرافية) مع نسبة المصدر؛ الأعمال المفاهيمية الثمانية مولّدة لهذا المشروع وليست وثائق تاريخية.
4. **لا اختلاق**: لم تُنسب عناوين أو أقوال غير موثّقة؛ الأعمال المذكورة في الملفات أعمال حقيقية.

الاقتباسات الأساسية تشمل: أفلاطون *المأدبة* 200هـ و203ب–هـ؛ أرسطو *الأخلاق النيقوماخية*؛ أبيقور الرسالة إلى مينيسيوس 127–132؛ سبينوزا *الأخلاق* III؛ شوبنهاور *العالم إرادة وتصوّرًا* §57؛ نيتشه *ما وراء الخير والشر* §19؛ فرويد *محاضرات تمهيدية* 1917؛ سارتر *الوجود والعدم*؛ هيغل *ظاهريات الروح* (الشهوة/الاعتراف).

---

## 8) الوصول وSEO · Accessibility & SEO

- HTML semantics: `header/nav/main/section/figure/blockquote`, skip-link, visible focus rings.
- Dialogs and menus close on `Esc`, focus trap in the full-screen index.
- Keyboard-operable map nodes, quiz options, deck.
- Metadata per route (`title`, `description`, canonical, OG), `robots.txt`, dynamic `sitemap.xml`, 1200×630 OG image.
- `prefers-reduced-motion` honoured; `@media print` fallback for reveals.

---

## 9) النشر على Vercel · Deploy

**Dashboard**: import the repo → framework preset **Next.js** → build `npm run build` → output `.next` → set `NEXT_PUBLIC_SITE_URL` to the production domain → Deploy.

**CLI**:

```bash
npm i -g vercel
vercel            # preview deployment
vercel --prod     # production
```

No server-only services, database or secrets are required; every route prerenders statically. After attaching a custom domain, update `NEXT_PUBLIC_SITE_URL` and redeploy so canonical URLs, OG tags, sitemap and robots match.

---

## 10) حدود معروفة · Known limitations

- الترجمة العربية للاقتباسات أُعدّت للعرض التعليمي، وليست نسخة نقدية معتمدة؛ النصوص الأصلية مذكورة للإحالة.
- الأعمال المفاهيمية مولّدة بالذكاء الاصطناعي (طابع رمزي، لا وثائقي).
- بعض الصور التاريخية منخفضة الدقة في الأصل؛ عُدّلت لونيًّا فقط.
- المحتوى تعليمي مختصر، لا يغطّي كل تاريخ فلسفة الرغبة (مثلًا: الفينومينولوجيا المتأخرة، الأنثروبولوجيا، التحليل النفسي المعاصر).
- الوضعية المشكلة تجربة فكرية، وليست أداة قياس نفسي.
