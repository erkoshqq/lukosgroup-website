import ContactForm from "./ContactForm";
import { contactInfo, getPhones } from "./contactInfo";
import type { BrandKey } from "./brands";

// Блок заявки в конце страниц направлений: светлый фон, слева что будет после заявки, справа форма.
export default function DivisionCTA({
  division,
  title,
  text,
  benefits,
  placeholder,
  submitLabel,
  brand,
}: {
  division: string;
  eyebrow?: string;
  title: string;
  text: string;
  benefits: string[];
  placeholder?: string;
  submitLabel?: string;
  brand?: BrandKey;
}) {
  return (
    <section className="w-full bg-concrete text-ink py-20 md:py-28 px-6">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05]">{title}</h2>
          <p className="mt-6 text-lg text-graphite leading-relaxed">{text}</p>
          <ul className="mt-8 border-t border-rule">
            {benefits.map((b) => (
              <li key={b} className="py-4 border-b border-rule">{b}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-2">
            {getPhones(brand).map((p) => (
              <a key={p.href} href={p.href} className="font-cond text-2xl font-semibold hover:underline underline-offset-4">
                {p.label}
              </a>
            ))}
            <a href={contactInfo.email.href} className="text-graphite hover:text-ink underline underline-offset-4">
              {contactInfo.email.label}
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="bg-white border border-rule p-6 md:p-10">
            <h3 className="text-2xl font-semibold mb-6">Оставьте заявку</h3>
            <ContactForm division={division} placeholder={placeholder} submitLabel={submitLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
