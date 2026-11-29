export default function PresentationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <main id="main" className="presentation-root">{children}</main>;
}
