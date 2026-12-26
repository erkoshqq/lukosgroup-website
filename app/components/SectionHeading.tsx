// Заголовок секции: крупный узкий заголовок слева и пояснение.
// eyebrow и center оставлены для совместимости, но больше не выводятся.
export default function SectionHeading({
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className="mb-12 md:mb-14 grid lg:grid-cols-12 gap-6 lg:gap-10 items-end">
      <h2 className="lg:col-span-6 text-4xl md:text-5xl font-semibold text-ink leading-[1.05]">{title}</h2>
      {description && (
        <p className="lg:col-span-5 lg:col-start-8 text-graphite text-lg leading-relaxed">{description}</p>
      )}
    </div>
  );
}
