import LogoGrid from "./LogoGrid";

// Заказчики: статичная сетка логотипов вместо бегущей строки.
const clients = [
  { name: "АлЭС", logo: "/clients/AlES.png" },
  { name: "Богатырь Комир", logo: "/clients/bogatyr.webp" },
  { name: "Kazakhmys", logo: "/clients/kazakhmys.png" },
  { name: "Казатомпром", logo: "/clients/kazatomprom.png" },
  { name: "Казхром", logo: "/clients/kazchrome.jpg" },
  { name: "KazMinerals", logo: "/clients/kazminerals.png" },
  { name: "КазМунайГаз", logo: "/clients/kazmunaygaz.webp" },
  { name: "ПетроКазахстан", logo: "/clients/petrokazakhstan.webp" },
  { name: "Темир жолы", logo: "/clients/temirzholy.avif" },
];

export default function ClientsMarquee() {
  return (
    <section className="w-full bg-white text-ink py-20 md:py-24 px-6 border-t border-rule">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05]">Заказчики</h2>
          <p className="mt-5 text-lg text-graphite leading-relaxed">
            Более 150 компаний доверили нам обследование своих объектов.
          </p>
        </div>
        <div className="lg:col-span-8">
          <LogoGrid items={clients} />
        </div>
      </div>
    </section>
  );
}
