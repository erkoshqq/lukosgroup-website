"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { brands, groupInfo, type BrandKey } from "./brands";
import { contactInfo, getPhones } from "./contactInfo";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer({ brand }: { brand?: BrandKey }) {
  const division = brand ? brands[brand] : null;
  const description = division?.description ?? groupInfo.description;
  const companyLinks = division?.footerCompanyLinks ?? groupInfo.footerCompanyLinks;
  const serviceLinks = division?.footerServiceLinks ?? [];
  // Другие направления группы - одинаково во всех футерах направлений
  const groupLinks = division
    ? [
        { title: "lukos group - главная", href: "/" },
        ...groupInfo.footerCompanyLinks
          .filter((l) => l.href !== division.homeHref)
          .map((l) => ({ ...l, title: `Lukos ${l.title}` })),
      ]
    : [];
  const columns = 2 + (serviceLinks.length ? 1 : 0) + (groupLinks.length ? 1 : 0) + 1;
  const lgCols = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" }[columns] ?? "lg:grid-cols-4";
  // На общих страницах группы (главная, политика, 404) показываем номера всех трёх направлений с подписями,
  // на страницах направления - только его номера.
  const phoneGroups: { title?: string; phones: ReturnType<typeof getPhones> }[] = brand
    ? [{ phones: getPhones(brand) }]
    : [
        { title: "Engineering", phones: getPhones("engineering") },
        { title: "Technologies", phones: getPhones("technologies") },
        { title: "Maintenance", phones: getPhones("maintenance") },
      ];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white/75">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 ${lgCols}`}>
          
          {/* Company Info */}
          <div>
            <Link href="/" className="text-2xl font-bold text-white mb-6 block">
              <span className="font-light">lukos</span>
              <span className="text-white/30 font-light">/</span>
              <span className="font-bold">group</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              {description}
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/lukosgroupkz/" 
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-900 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">{division ? "Компания" : "Направления"}</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors text-sm">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          {serviceLinks.length > 0 && (
            <div>
              <h3 className="text-white font-semibold text-lg mb-6">{division?.footerServiceTitle ?? "Услуги"}</h3>
              <ul className="space-y-3">
                {serviceLinks.map((link) => (
                  <li key={link.title + link.href}>
                    <Link href={link.href} className="hover:text-white transition-colors text-sm">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Group */}
          {groupLinks.length > 0 && (
            <div>
              <h3 className="text-white font-semibold text-lg mb-6">Группа LUKOS</h3>
              <ul className="space-y-3">
                {groupLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-white transition-colors text-sm">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contacts */}
          <div id="contacts">
            <h3 className="text-white font-semibold text-lg mb-6">Контакты</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                <div>
                  {phoneGroups.map((g, gi) => (
                    <div key={g.title ?? "all"} className={gi ? "mt-4" : ""}>
                      {g.title && <p className="text-xs opacity-70 mb-1">{g.title}</p>}
                  {g.phones.map((ph, i) => (
                    <div key={ph.href} className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${i ? "mt-2" : ""}`}>
                      <a href={ph.href} className="hover:text-white transition-colors text-sm whitespace-nowrap">
                        {ph.label}
                      </a>
                      {ph.wa && (
                        <a
                          href={ph.wa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-green-400 hover:text-green-300 transition-colors"
                          aria-label={`Написать в WhatsApp на ${ph.label}`}
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          WhatsApp
                        </a>
                      )}
                    </div>
                  ))}
                    </div>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                <a href="mailto:info@lukosgroup.kz" className="hover:text-white transition-colors text-sm">
                  info@lukosgroup.kz
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                <a href="https://go.2gis.com/dMrav" className="hover:text-white transition-colors text-sm">
                  г. Караганда, район им. Казыбек би ул. Орлова, стр. 113/2
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  {contactInfo.hours.map((h) => (
                    <span key={h} className="block">{h}</span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} LUKOS GROUP. Все права защищены.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-gray-500 hover:text-white transition-colors">
                Политика конфиденциальности
              </Link>
              <Link href="/terms" className="text-gray-500 hover:text-white transition-colors">
                Условия использования
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}