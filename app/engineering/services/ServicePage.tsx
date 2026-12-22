import Image from "next/image";
import Link from "next/link";
import DivisionPageHero from "../../components/DivisionPageHero";
import { services } from "./data";

// Своё фото у каждой услуги: в data.ts у всех одна и та же картинка
const PHOTO: Record<string, string> = {
  "technical-inspection": "/projects/2025/07.webp",
  defectoscopy: "/projects/2024/19.webp",
  "laboratory-tests": "/images/nursipribor.jpg",
  "geodetic-survey": "/images/random1.jpg",
  "verification-calculation": "/projects/2024/18.webp",
  "geological-survey": "/projects/2026/09.webp",
};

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
                {(PHOTO[s.id] ?? s.image) && <Image src={PHOTO[s.id] ?? s.image!} alt="" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />}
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
    </main>
  );
}
