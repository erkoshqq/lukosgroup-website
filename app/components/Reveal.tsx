// Раньше блок плавно выезжал при прокрутке. Теперь это обычная обёртка:
// появление каждого блока с анимацией выглядит шаблонно.
export default function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
