import Image from "next/image";
import Link from "next/link";
import DivisionPageHero from "../../components/DivisionPageHero";
import { services } from "./data";
import { SERVICE_PHOTO } from "./photos";
import RuledList from "../../components/RuledList";

const PREPARE = [
  { title: "Что за объект", text: "Назначение, этажность или высота, площадь, год постройки. Достаточно примерно." },
  { title: "Зачем нужно заключение", text: "Реконструкция или перепланировка, покупка или продажа, банк, суд, плановое обследование, авария." },
  { title: "Какие есть документы", text: "Проект, исполнительная документация, прежние заключения. Если документов нет, выполним обмеры на объекте." },
  { title: "Где находится", text: "Город или район. Выезжаем во все регионы Казахстана." },
];

// Список услуг Engineering: каждая услуга - строка с фото, описанием, поводами заказать и ссылкой.
export default function ServicesPage() {
  return (
    <main className="text-ink bg-white">
      <DivisionPageHero
        title="Услуги"
        description="Основная работа - техническое обследование зданий и сооружений. Дефектоскопия, испытания, геодезия и расчёты обычно входят в него, но каждую из них можно заказать отдельно."
      />

      <section className="py-16 md:py-24 px-6">
        <ol className="max-w-[1400px] mx-auto border-t border-rule">
          {services.map((s) => (
            <li key={s.id} className="border-b border-rule py-10 md:py-14 grid lg:grid-cols-12 gap-8">
              <Link href={`/engineering/services/${s.id}`} className="lg:col-span-4 block relative aspect-[4/3] bg-concrete" tabIndex={-1} aria-hidden>
                {SERVICE_PHOTO[s.id] && <Image src={SERVICE_PHOTO[s.id].src} alt="" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />}
              </Link>
              <div className="lg:col-span-5">
                <h2 className="text-3xl md:text-4xl font-semibold leading-tight">
                  <Link href={`/engineering/services/${s.id}`} className="hover:underline underline-offset-4">
                    {s.title}
                  </Link>
                </h2>
                <p className="mt-4 text-lg text-graphite leading-relaxed">{s.fullDesc ?? s.shortDesc}</p>
                <Link
                  href={`/engineering/services/${s.id}`}
                  className="inline-block mt-6 font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2"
                >
                  Подробнее об услуге
                </Link>
              </div>
              {s.cases?.length ? (
                <div className="lg:col-span-3">
                  <p className="text-sm text-graphite">Когда нужна</p>
                  <ul className="mt-3 space-y-2">
                    {s.cases.slice(0, 5).map((c) => (
                      <li key={c} className="leading-snug">{c}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      {/* Обследование целиком или отдельная услуга */}
      <section className="bg-concrete py-16 md:py-24 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10">
          <h2 className="lg:col-span-5 text-4xl md:text-5xl font-semibold leading-[1.05]">Обследование целиком или отдельная услуга</h2>
          <div className="lg:col-span-7 space-y-5 text-lg leading-relaxed text-graphite max-w-[44rem]">
            <p>
              Чаще всего заказывают техническое обследование целиком. В него уже входят дефектоскопия, испытания бетона
              и металла, геодезические замеры и поверочный расчёт: всё это нужно, чтобы определить категорию технического
              состояния конструкций и выдать заключение.
            </p>
            <p>
              Отдельно эти работы заказывают, когда задача узкая: проверить сварные швы перед приёмкой, измерить крен
              или осадку, подтвердить прочность бетона, пересчитать конструкцию под новую нагрузку. Если не уверены,
              что нужно в вашем случае, опишите задачу, и мы подскажем состав работ.
            </p>
          </div>
        </div>
      </section>

      {/* Что подготовить для расчёта стоимости */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05]">Что сообщить для расчёта стоимости</h2>
            <p className="mt-6 text-lg text-graphite leading-relaxed">
              Стоимость зависит от объекта и задачи. Чем больше из этого списка вы сообщите, тем точнее будет расчёт.
              Отвечаем в течение часа в рабочее время.
            </p>
          </div>
          <div className="lg:col-span-7">
            <RuledList items={PREPARE} />
          </div>
        </div>
      </section>
    </main>
  );
}
