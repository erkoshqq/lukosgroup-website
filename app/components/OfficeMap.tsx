import { MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { contactInfo } from "./contactInfo";

// Карта офиса для страниц «Контакты» всех направлений. Офис у группы один.
const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d161.02953348072043!2d73.09217531992667!3d49.777178147866884!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x42434752f899ce23%3A0xecaf807ba69f371c!2z0YPQuy4g0J7RgNC70L7QstCwIDExMy8yLCDQmtCw0YDQsNCz0LDQvdC00LAgMTAwMDAw!5e0!3m2!1sru!2skz!4v1765017770344!5m2!1sru!2skz";

export default function OfficeMap({ subtitle }: { subtitle: string }) {
  return (
    <section className="w-full bg-gray-50 py-24 px-6">
      <div className="max-w-[1600px] mx-auto">
        <Reveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">Как нас найти</h2>
          <p className="text-gray-600 text-lg">{subtitle}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative h-96 bg-gray-200 rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src={MAP_SRC}
              title={`Карта: ${contactInfo.address.label}`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-gray-700">
            <span className="flex items-center gap-2 text-center">
              <MapPin className="w-5 h-5 text-blue-900 shrink-0" />
              {contactInfo.address.label}
            </span>
            <a
              href={contactInfo.address.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-900 font-medium underline underline-offset-4 hover:text-blue-700"
            >
              Маршрут в 2ГИС
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
