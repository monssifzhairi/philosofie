import type { Metadata } from "next";
import PresentationLauncher from "@/components/PresentationLauncher";

export const metadata: Metadata = {
  title: "وضع العرض — درس الرغبة في الفصل",
  description:
    "عرض تقديمي بتكوين 16:9 لدرس الرغبة: 25 شريحة، تنقّل بلوحة المفاتيح، ملاحظات للمدرّس، وتصميم محسوب لشاشات 1366×768 و1920×1080.",
  alternates: { canonical: "/presentation" },
  robots: { index: false, follow: true },
};

export default function PresentationPage() {
  return <PresentationLauncher />;
}
