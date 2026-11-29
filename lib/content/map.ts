import type { AxisSlug } from "./types";

export interface MapNode {
  id: string;
  term: string;
  orig: string;
  x: number;
  y: number;
  r: number;
  core?: boolean;
  summary: string;
  philosophers: string[];
  glossary: string;
  axes: AxisSlug[];
  related: string[];
}

export const MAP_NODES: MapNode[] = [
  {
    id: "desire",
    term: "الرغبة",
    orig: "Désir / Begierde",
    x: 400,
    y: 340,
    r: 82,
    core: true,
    summary:
      "مركز الخريطة: نزوع واعٍ نحو موضوع يُتصوّر جاذبًا. تتصل بها كل المفاهيم الأخرى: تنشأ من نقص، تصطدم بالإرادة، تطلب اللذة، وتتعلّق بالسعادة.",
    philosophers: ["plato", "spinoza", "hegel"],
    glossary: "desire",
    axes: ["need", "will", "happiness"],
    related: ["lack", "need", "will", "pleasure", "happiness", "freedom", "satisfaction"],
  },
  {
    id: "need",
    term: "الحاجة",
    orig: "Besoin",
    x: 400,
    y: 92,
    r: 56,
    summary:
      "نقص محدود بموضوعه يُسدّ بالإشباع. أرض الرغبة لا حدّها: الرغبة تتجاوز الحاجة لأنها تمرّ باللغة والخيال والآخرين.",
    philosophers: ["epicurus", "aristotle"],
    glossary: "need",
    axes: ["need"],
    related: ["desire", "lack", "satisfaction"],
  },
  {
    id: "lack",
    term: "النقص",
    orig: "Manque",
    x: 168,
    y: 176,
    r: 56,
    summary:
      "بنية الرغبة عند أفلاطون وشوبنهاور وسارتر: نرغب في ما لا نملكه. تصوّر قوي، لكنه لا يفسّر الرغبات التي تزيد القوة بدل أن تملأ ثقبًا.",
    philosophers: ["plato", "schopenhauer", "sartre"],
    glossary: "lack",
    axes: ["need", "will"],
    related: ["desire", "need", "will"],
  },
  {
    id: "will",
    term: "الإرادة",
    orig: "Volonté",
    x: 632,
    y: 176,
    r: 56,
    summary:
      "قدرة على توجيه الفعل أو الامتناع عنه. هل هي قوة مستقلة عن الرغبة، أم تنظيم لها؟ من هنا سؤال السيادة على الذات.",
    philosophers: ["aristotle", "spinoza", "freud", "sartre"],
    glossary: "will",
    axes: ["will"],
    related: ["desire", "lack", "freedom"],
  },
  {
    id: "freedom",
    term: "الحرية",
    orig: "Liberté",
    x: 672,
    y: 348,
    r: 56,
    summary:
      "ليست غياب الأسباب: عند سبينوزا وعي بالضرورة، وعند سارتر بنية الوعي، وعند أرسطو ممارسة تُبنى بالعادة. الحرية والرغبة تتشابكان.",
    philosophers: ["spinoza", "sartre"],
    glossary: "freedom",
    axes: ["will"],
    related: ["desire", "will", "happiness"],
  },
  {
    id: "pleasure",
    term: "اللذة",
    orig: "Plaisir",
    x: 608,
    y: 512,
    r: 56,
    summary:
      "حالة إيجابية ترافق الإشباع أو الفعل غير المعوق. عند أبيقور: غياب الألم والاضطراب؛ عند أرسطو: كمال الفعل؛ عند فرويد: علامة تخفيف الإثارة.",
    philosophers: ["epicurus", "aristotle", "freud"],
    glossary: "pleasure",
    axes: ["happiness"],
    related: ["desire", "happiness", "satisfaction"],
  },
  {
    id: "satisfaction",
    term: "الإشباع",
    orig: "Satisfaction",
    x: 188,
    y: 512,
    r: 56,
    summary:
      "إزالة النقص أو تحقيق الرغبة. سؤال المحور الثالث: هل الإشباع يؤدي إلى السعادة؟ التجربة تقول: أحيانًا يزيل الرغبة دون أن يُنتج معنى.",
    philosophers: ["epicurus", "schopenhauer", "hegel"],
    glossary: "hedonic",
    axes: ["happiness"],
    related: ["desire", "need", "pleasure", "happiness"],
  },
  {
    id: "happiness",
    term: "السعادة",
    orig: "Eudaimonia",
    x: 400,
    y: 588,
    r: 56,
    summary:
      "ليست مجموع لذّات. عند أرسطو نشاط فاضل، وعند سبينوزا فرح عقلي، وعند هيغل مصالحة عبر الاعتراف، وعند سارتر أصالة تتحمّل النقص.",
    philosophers: ["aristotle", "spinoza", "hegel", "sartre"],
    glossary: "eudaimonia",
    axes: ["happiness"],
    related: ["desire", "pleasure", "freedom", "satisfaction"],
  },
];

export const MAP_EDGES: { from: string; to: string }[] = [
  { from: "desire", to: "need" },
  { from: "desire", to: "lack" },
  { from: "desire", to: "will" },
  { from: "desire", to: "freedom" },
  { from: "desire", to: "pleasure" },
  { from: "desire", to: "satisfaction" },
  { from: "desire", to: "happiness" },
  { from: "need", to: "lack" },
  { from: "need", to: "satisfaction" },
  { from: "lack", to: "will" },
  { from: "will", to: "freedom" },
  { from: "satisfaction", to: "pleasure" },
  { from: "pleasure", to: "happiness" },
  { from: "happiness", to: "freedom" },
];
