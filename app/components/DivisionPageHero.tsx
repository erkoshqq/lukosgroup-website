// Первый экран внутренних страниц: сплошной тёмно-синий фон, крупный узкий заголовок слева.
// eyebrow и visual оставлены для совместимости: подпись капсом и контурные рисунки выглядели шаблонно.
export default function DivisionPageHero({
  title,
  description,
  children,
  tall = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  tall?: boolean;
  visual?: React.ReactNode;
}) {
  return (
    <section className="relative w-full bg-navy text-white">
      <div className={`max-w-[1400px] mx-auto px-6 w-full ${tall ? "pt-36 pb-20 md:pt-44 md:pb-28" : "pt-36 pb-16 md:pt-40 md:pb-20"}`}>
        <h1
          className={`font-semibold leading-[1.02] max-w-[16em] ${
            tall ? "text-[2.75rem] sm:text-6xl xl:text-[5.25rem]" : "text-4xl sm:text-5xl md:text-6xl"
          }`}
        >
          {title}
        </h1>
        {description && <p className="mt-6 text-lg md:text-xl text-white/75 leading-relaxed max-w-[40rem]">{description}</p>}
        {children}
      </div>
    </section>
  );
}
