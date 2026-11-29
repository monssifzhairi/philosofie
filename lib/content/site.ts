export interface NavItem {
  href: string;
  num: string;
  title: string;
  latin: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { href: "/", num: "00", title: "الرئيسية", latin: "Home" },
  { href: "/intro", num: "01", title: "مقدمة: مفهوم الرغبة", latin: "Introduction" },
  { href: "/problem", num: "02", title: "الوضعية المشكلة", latin: "Problem" },
  { href: "/axis/need", num: "03", title: "الرغبة والحاجة", latin: "Desire & Need" },
  { href: "/axis/will", num: "04", title: "الرغبة والإرادة", latin: "Desire & Will" },
  { href: "/axis/happiness", num: "05", title: "الرغبة والسعادة", latin: "Desire & Happiness" },
  { href: "/philosophers", num: "06", title: "مكتبة الفلاسفة", latin: "Philosophers" },
  { href: "/comparisons", num: "07", title: "المقارنات الفلسفية", latin: "Comparisons" },
  { href: "/map", num: "08", title: "الخريطة المفاهيمية", latin: "Concept Map" },
  { href: "/glossary", num: "09", title: "المعجم الفلسفي", latin: "Glossary" },
  { href: "/references", num: "10", title: "المراجع والمصادر", latin: "Bibliography" },
  { href: "/conclusion", num: "11", title: "خاتمة الرحلة", latin: "Conclusion" },
];

export const HEADER_NAV: NavItem[] = [
  PRIMARY_NAV[1]!,
  PRIMARY_NAV[3]!,
  PRIMARY_NAV[4]!,
  PRIMARY_NAV[5]!,
  PRIMARY_NAV[6]!,
  PRIMARY_NAV[11]!,
];

export const SITE = {
  nameAr: "الرغبة",
  nameLatin: "The Desire",
  tagline: "متحف فلسفي رقمي",
  description:
    "متحف فلسفي رقمي يستكشف مفهوم الرغبة من خلال أربعة فصول وتسعة فلاسفة وأعمال بصرية أصلية، بمناسبة درس الرغبة في الفلسفة.",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://the-desire.vercel.app",
};

