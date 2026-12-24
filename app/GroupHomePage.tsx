import Image from "next/image";
import Link from "next/link";
import Footer from "./components/Footer";
import CallMenu from "./components/CallMenu";
import { getPhones } from "./components/contactInfo";

// Главная группы: три направления крупными строками. У каждого свой телефон,
// чтобы человек сразу попадал в нужное направление.
const divisions = [
  {
    key: "engineering",
    href: "/engineering",
    name: "Lukos Engineering",
    role: "Техническое обследование зданий и сооружений",
    description:
      "Обследование, дефектоскопия, лабораторные испытания, геодезия и поверочные расчёты. Государственная лицензия и аккредитации, более 3500 обследованных объектов.",
  },
  {
    key: "technologies",
    href: "/technologies",
    name: "Lukos Technologies",
    role: "Поставка ИТ-оборудования",
    description:
      "Серверы, системы хранения данных, сети, рабочие станции и ИБП для бизнеса и госсектора: подбор по ТЗ, поставка, монтаж и настройка.",
  },
  {
    key: "maintenance",
    href: "/maintenance",
    name: "Lukos Maintenance",
    role: "Обслуживание оборудования на производстве",
    description:
      "Своя бригада обслуживает и ремонтирует приводы, редукторы, насосы и конвейеры на действующих предприятиях, по заявкам и в системах учёта заказчика.",
  },
] as const;

export default function GroupHomePage() {
  return (
    <div className="bg-white text-ink">
      <header className="bg-navy text-white">
        <div className="max-w-[1400px] mx-auto w-full px-6 py-6 flex items-center justify-between gap-4">
          <span className="flex items-baseline text-2xl sm:text-3xl">
            <span className="font-light">lukos</span>
            <span className="text-white/30 font-light">/</span>
            <span className="font-bold">group</span>
          </span>
          <div className="hidden md:block">
            <CallMenu brand="group" />
          </div>
          <div className="md:hidden">
            <CallMenu brand="group" compact />
          </div>
        </div>
      </header>

      <main>
        <section className="bg-navy text-white px-6 pt-12 pb-16 md:pt-20 md:pb-24">
          <div className="max-w-[1400px] mx-auto">
            <h1 className="font-semibold leading-[1.02] text-[2.75rem] sm:text-6xl xl:text-[5.25rem] max-w-[14em]">
              Инженерия, ИТ-оборудование и промышленный сервис
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/75 leading-relaxed max-w-[40rem]">
              LUKOS GROUP - группа компаний из Караганды. Три направления, у каждого своя команда и свои
              телефоны. Работаем по всему Казахстану.
            </p>
          </div>
        </section>

        {/* Команда группы: фото в фирменной форме */}
        <section className="px-6 bg-navy">
          <div className="max-w-[1400px] mx-auto grid grid-cols-3 gap-4 md:gap-6 translate-y-10 md:translate-y-16">
            {[
              ["/images/spina.jpg", "Инженер LUKOS на промышленной площадке"],
              ["/images/random1.jpg", "Инженеры LUKOS с лазерным сканером"],
              ["/images/nuray2.jpg", "Специалист LUKOS в производственном цехе"],
            ].map(([src, alt]) => (
              <div key={src} className="relative aspect-[4/5] md:aspect-[4/3]">
                <Image src={src} alt={alt} fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 pt-16 md:pt-24">
          <ul className="max-w-[1400px] mx-auto">
            {divisions.map((d) => {
              const phone = getPhones(d.key)[0];
              return (
                <li key={d.key} className="border-b border-rule py-10 md:py-14 grid lg:grid-cols-12 gap-6 lg:gap-10">
                  <div className="lg:col-span-5">
                    <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05]">
                      <Link href={d.href} className="hover:underline underline-offset-[6px]">
                        {d.name}
                      </Link>
                    </h2>
                    <p className="mt-2 text-lg text-graphite">{d.role}</p>
                  </div>
                  <p className="lg:col-span-4 text-lg leading-relaxed">{d.description}</p>
                  <div className="lg:col-span-3 flex flex-col gap-3 lg:items-end">
                    <Link
                      href={d.href}
                      className="inline-flex items-center px-6 py-3 bg-navy text-white font-medium rounded-sm hover:bg-[#1d3866] transition-colors"
                    >
                      Перейти на сайт
                    </Link>
                    <a href={phone.href} className="font-cond text-xl font-semibold hover:underline underline-offset-4">
                      {phone.label}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}
