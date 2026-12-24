import LogoMarquee from "./LogoMarquee";

// Заказчики: бесконечная лента логотипов.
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
    <section className="w-full bg-white text-ink py-20 md:py-24 border-t border-rule">
      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10">
        <h2 className="lg:col-span-6 text-4xl md:text-5xl font-semibold leading-[1.05]">Заказчики</h2>
        <p className="lg:col-span-5 lg:col-start-8 text-lg text-graphite leading-relaxed">
          Более 150 компаний доверили нам обследование своих объектов.
        </p>
      </div>
      <LogoMarquee items={clients} />
    </section>
  );
}
