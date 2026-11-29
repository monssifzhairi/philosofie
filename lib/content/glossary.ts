export type GlossaryCategory = "أساسيات" | "قوى النفس" | "ميتافيزيقا وأخلاق" | "مفاهيم حديثة";

export interface GlossaryTerm {
  id: string;
  term: string;
  orig: string;
  en: string;
  category: GlossaryCategory;
  definition: string;
  philosophers: string[];
  related: string[];
}

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  "أساسيات",
  "قوى النفس",
  "ميتافيزيقا وأخلاق",
  "مفاهيم حديثة",
];

export const GLOSSARY: GlossaryTerm[] = [
  {
    id: "desire",
    term: "الرغبة",
    orig: "Désir / Begierde",
    en: "Desire",
    category: "أساسيات",
    definition:
      "نزوع واعٍ نحو موضوع يُتصوّر جاذبًا أو خيرًا. تختلف عن الحاجة في أنها تتغذّى على التصوّر والخيال، ولا تتوقف بالضرورة عند سدّ نقص.",
    philosophers: ["plato", "spinoza", "hegel"],
    related: ["need", "lack", "eros"],
  },
  {
    id: "need",
    term: "الحاجة",
    orig: "Besoin",
    en: "Need",
    category: "أساسيات",
    definition:
      "نقص في شروط البقاء أو التوازن، يُقاس بموضوعه ويُسدّ بإزالته. الحاجة محدودة، بخلاف الرغبة التي قد تتجدّد بعد الإشباع.",
    philosophers: ["epicurus", "aristotle"],
    related: ["desire", "natural-desire"],
  },
  {
    id: "eros",
    term: "الإيروس",
    orig: "Ἔρως",
    en: "Eros",
    category: "أساسيات",
    definition:
      "في اليونانية: الحب/الشوق. عند أفلاطون، قوة وسيطة بين البشر والآلهة، ابن الفقر والحيلة؛ تبدأ من نقص وتتوجّه إلى الجمال.",
    philosophers: ["plato"],
    related: ["lack", "desire", "sublimation"],
  },
  {
    id: "epithymia",
    term: "الإيبيميا",
    orig: "Ἐπιθυμία",
    en: "Appetite",
    category: "قوى النفس",
    definition:
      "الشهوة أو النزوع الحسّي عند أفلاطون وأرسطو؛ أدنى أجزاء النفس في التقسيم الأفلاطوني، ومتعلّقة باللذة والألم الجسديين.",
    philosophers: ["plato", "aristotle"],
    related: ["thumos", "desire"],
  },
  {
    id: "thumos",
    term: "الثيموس",
    orig: "Θυμός",
    en: "Spirit",
    category: "قوى النفس",
    definition:
      "الجزء الانفعالي/الغضبي من النفس عند أفلاطون؛ طاقة يمكن أن تكون حليفًا للعقل أو خصمًا له. منه يأتي الحماس والكرامة والغضب.",
    philosophers: ["plato"],
    related: ["epithymia", "virtue"],
  },
  {
    id: "orexis",
    term: "الأوركسيس",
    orig: "Ὄρεξις",
    en: "Orexis / striving",
    category: "قوى النفس",
    definition:
      "الجنس الأعلى لكل نزوع عند أرسطو، يشمل الشهوة والحمية والإرادة العاقلة. الرغبة عنده حركة نحو غاية، لا مجرد نقص.",
    philosophers: ["aristotle"],
    related: ["prohairesis", "desire"],
  },
  {
    id: "prohairesis",
    term: "الاختيار",
    orig: "Προαίρεσις",
    en: "Choice",
    category: "قوى النفس",
    definition:
      "قرار بين بدائل يجمع التفكير والميل. يعرّفه أرسطو بأنه «رغبة عاقلة» أو «عقل راغب»، ويميّزه عن الشهوة والرغبة العامة.",
    philosophers: ["aristotle"],
    related: ["orexis", "akrasia", "will"],
  },
  {
    id: "akrasia",
    term: "ضعف الإرادة",
    orig: "Ἀκρασία",
    en: "Akrasia",
    category: "قوى النفس",
    definition:
      "أن يعرف الفاعل ما هو أفضل ثم يفعل خلافه، بسبب غلبة رغبة أو انفعال. مشكلة مركزية في الأخلاق اليونانية.",
    philosophers: ["aristotle", "plato"],
    related: ["prohairesis", "will"],
  },
  {
    id: "conatus",
    term: "الشوق / الكوناتوس",
    orig: "Conatus",
    en: "Striving",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "عند سبينوزا: سعي كل كائن إلى المحافظة على وجوده وزيادة قوّته. حين يصبح واعيًا يُسمّى رغبة، وهو جوهر الإنسان.",
    philosophers: ["spinoza"],
    related: ["desire", "joy", "freedom"],
  },
  {
    id: "affects",
    term: "الانفعالات",
    orig: "Affectus",
    en: "Affects",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "عند سبينوزا: حالات تزيد قوة الفعل أو تنقصها. أصولها ثلاثة: الرغبة، والفرح، والحزن. ليست خطايا بل ظواهر تخضع لقوانين.",
    philosophers: ["spinoza"],
    related: ["joy", "conatus", "freedom"],
  },
  {
    id: "joy",
    term: "الفرح",
    orig: "Laetitia",
    en: "Joy",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "عند سبينوزا: انتقال من كمال أقل إلى كمال أكبر، أي زيادة في قوة الفعل. نقيضه الحزن. ليست اللذة العابرة بل نموّ الكينونة.",
    philosophers: ["spinoza"],
    related: ["affects", "beatitude"],
  },
  {
    id: "beatitude",
    term: "الطوبى",
    orig: "Beatitudo",
    en: "Blessedness",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "عند سبينوزا: حالة الفرح العقلي النابعة من معرفة الأشياء في ضرورتها. ليست مكافأة للفضيلة، بل الفضيلة نفسها.",
    philosophers: ["spinoza"],
    related: ["joy", "freedom", "happiness"],
  },
  {
    id: "lack",
    term: "النقص",
    orig: "Manque",
    en: "Lack",
    category: "أساسيات",
    definition:
      "بنية الرغبة بوصفها علاقة بغياب: نرغب في ما لا نملكه. عند أفلاطون وشوبنهاور وسارتر أساس الرغبة؛ وعند سبينوزا وأرسطو لا تُختزل الرغبة فيه.",
    philosophers: ["plato", "schopenhauer", "sartre"],
    related: ["desire", "eros", "conatus"],
  },
  {
    id: "pleasure",
    term: "اللذة",
    orig: "Ἡδονή / Plaisir",
    en: "Pleasure",
    category: "أساسيات",
    definition:
      "حالة إيجابية مرتبطة بالإشباع أو بنشاط غير معوق. عند أبيقور: غياب الألم والاضطراب؛ عند أرسطو: كمال الفعل.",
    philosophers: ["epicurus", "aristotle", "freud"],
    related: ["ataraxia", "happiness", "pleasure-principle"],
  },
  {
    id: "ataraxia",
    term: "الطمأنينة",
    orig: "Ἀταραξία",
    en: "Ataraxia",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "غياب الاضطراب النفسي. غاية عند أبيقور والرواقيين، تُبلَغ بتحرير النفس من الخوف والرغبات الفارغة.",
    philosophers: ["epicurus"],
    related: ["aponia", "pleasure", "happiness"],
  },
  {
    id: "aponia",
    term: "الخلوّ من الألم",
    orig: "Ἀπονία",
    en: "Aponia",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "غياب الألم الجسدي. يقرنه أبيقور بالطمأنينة النفسية لتعريف اللذة العليا: «خلوّ الجسد من الألم وخلوّ النفس من الاضطراب».",
    philosophers: ["epicurus"],
    related: ["ataraxia", "pleasure"],
  },
  {
    id: "natural-desire",
    term: "الرغبة الطبيعية",
    orig: "Natural desire",
    en: "Natural desire",
    category: "أساسيات",
    definition:
      "عند أبيقور: رغبة لها أساس في الطبيعة، وتكون ضرورية (طعام، ماء) أو غير ضرورية (طعام لذيذ). تُقابل الرغبة الفارغة التي لا حدّ لها.",
    philosophers: ["epicurus"],
    related: ["empty-desire", "need"],
  },
  {
    id: "empty-desire",
    term: "الرغبة الفارغة",
    orig: "Empty desire",
    en: "Empty / groundless desire",
    category: "أساسيات",
    definition:
      "عند أبيقور: رغبة لا طبيعية ولا ضرورية، موضوعها لا حدّ له (الثروة، الشهرة، الخلود). تُنتج قلقًا لأنها لا تشبع.",
    philosophers: ["epicurus"],
    related: ["natural-desire", "ataraxia"],
  },
  {
    id: "eudaimonia",
    term: "الإودايمونيا",
    orig: "Εὐδαιμονία",
    en: "Eudaimonia",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "السعادة/الازدهار عند أرسطو: نشاط النفس وفق الفضيلة على مدى حياة كاملة، لا شعور لحظي. تحتاج إلى شروط خارجية معتدلة.",
    philosophers: ["aristotle"],
    related: ["virtue", "happiness", "pleasure"],
  },
  {
    id: "virtue",
    term: "الفضيلة",
    orig: "Ἀρετή",
    en: "Virtue",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "عند أرسطو: مَلَكة ثابتة في الاختيار، تتوسط بين إفراط وتفريط، وتُكتسب بالعادة والتربية لا بالمعرفة وحدها.",
    philosophers: ["aristotle", "plato"],
    related: ["eudaimonia", "moderation", "akrasia"],
  },
  {
    id: "moderation",
    term: "الاعتدال",
    orig: "Σωφροσύνη / Mesotēs",
    en: "Moderation / the mean",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "ضبط الرغبات وفق حكم العقل العملي؛ عند أرسطو «وسط» بين إفراط وتفريط يحدّده الوضع لا قاعدة جاهزة. عند أبيقور: اختيار الرغبات المحدودة.",
    philosophers: ["aristotle", "epicurus"],
    related: ["virtue", "natural-desire"],
  },
  {
    id: "will",
    term: "الإرادة",
    orig: "Volonté / Wille",
    en: "Will",
    category: "قوى النفس",
    definition:
      "قدرة على توجيه الفعل أو الامتناع عنه. عند شوبنهاور: القوة الميتافيزيقية العمياء التي تسعى في كل موجود. عند نيتشه: تركيب من أمر وطاعة.",
    philosophers: ["schopenhauer", "nietzsche", "sartre"],
    related: ["prohairesis", "freedom", "will-to-power"],
  },
  {
    id: "will-to-power",
    term: "إرادة القوة",
    orig: "Wille zur Macht",
    en: "Will to power",
    category: "مفاهيم حديثة",
    definition:
      "عند نيتشه: ميل الحياة إلى التجاوز وزيادة القوة وتشكيل الذات، لا مجرد السيطرة على الآخرين. مفهوم تفسيري مثير للجدل بين الدارسين.",
    philosophers: ["nietzsche"],
    related: ["will", "sublimation"],
  },
  {
    id: "freedom",
    term: "الحرية",
    orig: "Liberté",
    en: "Freedom",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "تختلف معانيها: غياب القيود (تحرّر)، أو فهم الضرورة (سبينوزا)، أو بنية الوعي التي لا تُحدَّد آليًّا (سارتر).",
    philosophers: ["spinoza", "sartre", "nietzsche"],
    related: ["determinism", "conatus", "bad-faith"],
  },
  {
    id: "determinism",
    term: "الحتمية",
    orig: "Déterminisme",
    en: "Determinism",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "مذهب يقول إن كل حدث، بما فيه الفعل الإنساني، تحدّده أسباب سابقة. يطرح مشكلة المسؤولية والحرية.",
    philosophers: ["spinoza", "freud", "schopenhauer"],
    related: ["freedom", "unconscious"],
  },
  {
    id: "unconscious",
    term: "اللاوعي",
    orig: "Unbewusste",
    en: "The unconscious",
    category: "مفاهيم حديثة",
    definition:
      "عند فرويد: نظام نفسي يحوي رغبات وذكريات مكبوتة، يؤثّر في السلوك دون أن يعيه صاحبه. يُستدلّ عليه من الأحلام والأعراض والزلات.",
    philosophers: ["freud", "nietzsche"],
    related: ["repression", "drive", "bad-faith"],
  },
  {
    id: "drive",
    term: "الدافع",
    orig: "Trieb",
    en: "Drive / instinct",
    category: "مفاهيم حديثة",
    definition:
      "عند فرويد: قوة على الحدّ بين الجسدي والنفسي، لها مصدر وهدف وموضوع. ليست غريزة بيولوجية خالصة، بل بنية نفسية.",
    philosophers: ["freud"],
    related: ["unconscious", "repression", "sublimation"],
  },
  {
    id: "repression",
    term: "الكبت",
    orig: "Verdrängung",
    en: "Repression",
    category: "مفاهيم حديثة",
    definition:
      "عند فرويد: دفع رغبة أو فكرة مؤلمة إلى اللاوعي. لا يلغيها بل يجعلها فاعلة في صورة أعراض أو أحلام أو سلوك مكرّر.",
    philosophers: ["freud"],
    related: ["unconscious", "drive", "sublimation"],
  },
  {
    id: "sublimation",
    term: "التسامي",
    orig: "Sublimierung",
    en: "Sublimation",
    category: "مفاهيم حديثة",
    definition:
      "عند فرويد: تحويل طاقة دافع جنسي أو عدواني إلى نشاط ثقافي أو فني أو فكري مقبول. شكل من أشكال تنظيم الرغبة لا إلغائها.",
    philosophers: ["freud", "nietzsche"],
    related: ["repression", "drive"],
  },
  {
    id: "pleasure-principle",
    term: "مبدأ اللذة",
    orig: "Lustprinzip",
    en: "Pleasure principle",
    category: "مفاهيم حديثة",
    definition:
      "عند فرويد: ميل النفس إلى طلب اللذة وتجنّب الألم. يوازنه في مرحلة لاحقة «مبدأ الواقع» عبر التأجيل والتكيّف.",
    philosophers: ["freud"],
    related: ["reality-principle", "pleasure"],
  },
  {
    id: "reality-principle",
    term: "مبدأ الواقع",
    orig: "Realitätsprinzip",
    en: "Reality principle",
    category: "مفاهيم حديثة",
    definition:
      "عند فرويد: تنظيم الرغبة بحسب شروط الواقع، بتأجيل الإشباع أو تعديله. ليس إلغاءً لمبدأ اللذة بل تفاوضًا معه.",
    philosophers: ["freud"],
    related: ["pleasure-principle", "repression"],
  },
  {
    id: "recognition",
    term: "الاعتراف",
    orig: "Anerkennung",
    en: "Recognition",
    category: "مفاهيم حديثة",
    definition:
      "عند هيغل: أن يرى الوعي نفسه منعكسًا في وعي آخر حرّ. شرط لتكوين الذات، وجوهر الرغبة الإنسانية في نظرته.",
    philosophers: ["hegel", "sartre"],
    related: ["master-slave", "desire"],
  },
  {
    id: "master-slave",
    term: "جدل السيد والعبد",
    orig: "Herrschaft und Knechtschaft",
    en: "Master–slave dialectic",
    category: "مفاهيم حديثة",
    definition:
      "في «ظاهريات الروح»: صراع وعيين على الاعتراف. يخاطر السيد بحياته فيسيطر، لكن العبد يحقّق وعيًا أعمق عبر العمل وتشكيل العالم.",
    philosophers: ["hegel"],
    related: ["recognition", "freedom"],
  },
  {
    id: "bad-faith",
    term: "سوء النية",
    orig: "Mauvaise foi",
    en: "Bad faith",
    category: "مفاهيم حديثة",
    definition:
      "عند سارتر: إنكار الحرية والمسؤولية بالادّعاء أن الطبيعة أو الدور الاجتماعي أو اللاوعي يحدّدنا تمامًا.",
    philosophers: ["sartre"],
    related: ["freedom", "unconscious"],
  },
  {
    id: "pour-soi",
    term: "الوجود لذاته",
    orig: "Pour-soi",
    en: "Being-for-itself",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "عند سارتر: الوجود الواعي الذي لا يطابق نفسه، بل يتجاوز ما هو عليه دائمًا. لهذا كان بنية نقص وحرية معًا.",
    philosophers: ["sartre"],
    related: ["en-soi", "lack", "freedom"],
  },
  {
    id: "en-soi",
    term: "الوجود في ذاته",
    orig: "En-soi",
    en: "Being-in-itself",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "عند سارتر: وجود الأشياء المكتفي بنفسه والمطابق لها، بلا وعي ولا إمكانية تجاوز. نقيض الوعي.",
    philosophers: ["sartre"],
    related: ["pour-soi"],
  },
  {
    id: "project",
    term: "المشروع",
    orig: "Projet",
    en: "Project",
    category: "مفاهيم حديثة",
    definition:
      "عند سارتر: اختيار حرّ شامل يمنح الأفعال معناها. التحليل الوجودي يقرأ حياة الشخص عبر مشروعه الأساسي.",
    philosophers: ["sartre"],
    related: ["freedom", "pour-soi"],
  },
  {
    id: "mimetic",
    term: "الرغبة المثلثية",
    orig: "Désir mimétique",
    en: "Mimetic desire",
    category: "مفاهيم حديثة",
    definition:
      "عند رينيه جيرار: نرغب في الأشياء بوساطة نموذج نقتدي به، لا مباشرة. تفسير معاصر لانتشار الرغبات وتنافسها.",
    philosophers: [],
    related: ["desire", "natural-desire"],
  },
  {
    id: "hedonic",
    term: "التكيّف الهدوني",
    orig: "Hedonic adaptation",
    en: "Hedonic adaptation",
    category: "مفاهيم حديثة",
    definition:
      "مفهوم في علم النفس المعاصر: عودة الإنسان إلى مستوى سعادة قريب من مستواه السابق بعد تغيّر كبير في حياته. صيغة تجريبية لملاحظة تجدّد الرغبة.",
    philosophers: ["schopenhauer"],
    related: ["pleasure", "lack"],
  },
  {
    id: "asceticism",
    term: "الزهد",
    orig: "Askēsis",
    en: "Asceticism",
    category: "ميتافيزيقا وأخلاق",
    definition:
      "تدريب على الامتناع عن المتع. عند شوبنهاور: طريق لإنكار الإرادة وتخفيف المعاناة. عند نيتشه: قد يكون قوة أو هروبًا حسب ما يخدمه.",
    philosophers: ["schopenhauer", "nietzsche"],
    related: ["will", "moderation"],
  },
  {
    id: "civilization",
    term: "الحضارة",
    orig: "Kultur",
    en: "Civilization",
    category: "مفاهيم حديثة",
    definition:
      "عند فرويد: تنظيم جماعي يفرض تأجيل الإشباع وكبت الدوافع، فيمنح الأمن مقابل ثمن نفسي. مصدر «القلق في الحضارة».",
    philosophers: ["freud"],
    related: ["repression", "reality-principle"],
  },
];

export const GLOSSARY_BY_ID: Record<string, GlossaryTerm> = Object.fromEntries(
  GLOSSARY.map((t) => [t.id, t]),
);
