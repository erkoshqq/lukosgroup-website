import Image from "next/image";
import Link from "next/link";
import DivisionPageHero from "../../components/DivisionPageHero";
import RuledList from "../../components/RuledList";
import CertificatesSlider from "../../components/CertificatesSlider";
import ClientsMarquee from "../../components/ClientsMarquee";
import { equipment } from "../../components/instrumentsData";

// «О направлении» Lukos Engineering: факты, команда, объекты, документы, заказчики.

const FACTS = [
  { value: "7 лет", label: "работаем по всему Казахстану" },
  { value: "3500+", label: "обследованных объектов" },
  { value: "26", label: "инженеров и специалистов" },
  { value: "12,3 млн м²", label: "обследованной площади" },
];

const HOW = [
  {
    title: "Аттестованные эксперты",
    text: "Заключения подписывают аттестованные специалисты. Работаем по аккредитации I и II уровня ответственности и государственной лицензии на изыскания.",
  },
  {
    title: "Собственные приборы",
    text: `${equipment.length} приборов неразрушающего контроля, геодезии и лабораторных испытаний. Замеры не зависят от арендного оборудования.`,
  },
  {
    title: "Мобильная лаборатория",
    text: "Часть испытаний проводим прямо на объекте, поэтому результаты готовы быстрее. С ней выезжаем и в труднодоступные районы.",
  },
  {
    title: "Вся страна",
    text: "Офис в Караганде, объекты во всех регионах Казахстана: от жилых домов до промышленных и инфраструктурных сооружений.",
  },
];

const SCOPE = [
  { title: "Оценка несущей способности", text: "Определяем несущую способность конструкций и степень их износа." },
  { title: "Выявление дефектов", text: "Находим скрытые дефекты неразрушающими методами контроля." },
  { title: "Испытания материалов", text: "Проверяем прочность бетона, металла и кладки, следим за деформациями." },
  { title: "Рекомендации по усилению", text: "Пишем, что и в каком порядке ремонтировать и усиливать." },
];

const WORK_PHOTOS = [
  { src: "/images/team/georadar-zdanie.webp", caption: "Георадарное обследование грунта у здания" },
  { src: "/images/team/ispytanie-betona.webp", caption: "Испытание бетона в шурфе" },
  { src: "/images/team/ultrazvuk-kolonna.webp", caption: "Ультразвуковой контроль колонны" },
  { src: "/images/spinairuletka.jpg", caption: "Обмерные работы" },
  { src: "/images/nursipribor.jpg", caption: "Геодезическая съёмка тахеометром" },
  { src: "/images/spinaipribor.jpg", caption: "Замеры на металлоконструкции" },
];

const OBJECT_PHOTOS = [
  { src: "/projects/amc.png", title: "Антенно-мачтовые сооружения" },
  { src: "/projects/electrostancia.png", title: "Электростанция" },
  { src: "/projects/elevator.png", title: "Элеватор" },
  { src: "/projects/gres1.png", title: "ГРЭС" },
  { src: "/projects/lep.png", title: "Линия электропередачи" },
  { src: "/projects/object.png", title: "Промышленный объект" },
  { src: "/projects/prom.png", title: "Промышленный объект" },
  { src: "/projects/dom.png", title: "Гражданское здание" },
];

export default function AboutPage() {
  return (
    <main className="text-ink bg-white">
      <DivisionPageHero
        title="Инженерное направление LUKOS GROUP"
        description="Обследуем здания и сооружения, проводим неразрушающий контроль, испытания и расчёты. Работаем по всему Казахстану."
      >
        <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-[64rem] border-t border-white/20 pt-6">
          {FACTS.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-white/70 leading-snug">{f.label}</dt>
              <dd className="font-cond text-4xl md:text-5xl font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </DivisionPageHero>

      {/* О компании: короткий связный текст */}
      <section className="pt-20 md:pt-28 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10">
          <h2 className="lg:col-span-5 text-4xl md:text-5xl font-semibold leading-[1.05]">О компании</h2>
          <div className="lg:col-span-7 space-y-5 text-lg leading-relaxed text-graphite max-w-[44rem]">
            <p>
              Lukos Engineering - инженерная компания из Караганды, входит в LUKOS GROUP. За 7 лет мы обследовали более 3500 зданий
              и сооружений общей площадью 12,3 млн м²: производственные корпуса, эстакады и металлоконструкции, антенно-мачтовые
              сооружения, общественные и жилые здания.
            </p>
            <p>
              В команде 26 инженеров и специалистов. Замеры делаем своими приборами неразрушающего контроля, геодезии
              и лабораторных испытаний, часть испытаний проводим прямо на объекте в мобильной лаборатории. По итогам выдаём
              техническое заключение с категорией состояния конструкций и рекомендациями, что ремонтировать и усиливать.
            </p>
            <p>
              Среди заказчиков - промышленные предприятия, строительные компании и государственные заказчики,
              всего более 150 компаний. Заключение подходит для ГАСК, банков, судов и проектировщиков.
            </p>
          </div>
        </div>
      </section>

      {/* Как работаем: текст и фото команды */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05]">Почему нашим заключениям доверяют</h2>
            <div className="mt-10">
              <RuledList items={HOW} />
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 grid gap-6">
            <figure>
              <div className="relative aspect-[4/3]">
                <Image src="/images/spina.jpg" alt="Инженер Lukos Engineering на объекте" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-sm text-graphite">Наш инженер на объекте</figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[4/3]">
                <Image src="/images/team/obmery-ruletka.webp" alt="Обмеры железобетонной колонны" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-sm text-graphite">Обмеры колонны</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Что входит в обследование */}
      <section className="bg-concrete py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-10">
            <h2 className="lg:col-span-5 text-4xl md:text-5xl font-semibold leading-[1.05]">Что входит в обследование</h2>
            <div className="lg:col-span-7">
              <RuledList items={SCOPE} />
              <Link href="/engineering/services" className="inline-block mt-6 font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2">
                Все услуги
              </Link>
            </div>
          </div>
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {WORK_PHOTOS.map((p) => (
              <figure key={p.src}>
                <div className="relative aspect-[4/3]">
                  <Image src={p.src} alt={p.caption} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-sm text-graphite">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Типы объектов */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05]">С какими объектами работаем</h2>
            <Link href="/engineering/projects" className="font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2">
              Проекты с описанием работ
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
            {OBJECT_PHOTOS.map((p) => (
              <li key={p.src}>
                <div className="relative aspect-[4/3]">
                  <Image src={p.src} alt={p.title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                </div>
                <p className="mt-2 font-medium">{p.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CertificatesSlider />
      <ClientsMarquee />
    </main>
  );
}
