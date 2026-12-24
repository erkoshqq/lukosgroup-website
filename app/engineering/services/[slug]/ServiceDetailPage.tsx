"use client";
import Image from "next/image";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { services } from "../data";
import { SERVICE_PHOTO } from "../photos";
import { contactInfo } from "../../../components/contactInfo";
import { seoContent } from "../seoContent";
import {
  ServiceFacts, ServiceIntro, ServiceMandatory, ServiceDeliverables,
  ServicePricing, ServicePerformer, ServiceFaq, ServiceRelated, faqJsonLd,
} from "./ServiceSeoSections";

export default function ServiceDetailPage({ slug }: { slug: string }) {
  const service = services.find((s) => s.id === slug);
  if (!service) return null;
  const extra = seoContent[service.id];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.fullDesc,
    "provider": {
      "@type": "Organization",
      "name": "Lukos Engineering",
      "url": "https://www.lukosgroup.kz/engineering",
      "telephone": contactInfo.phones[0].href.replace("tel:", ""),
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Караганда",
        "addressCountry": "KZ"
      }
    },
    "areaServed": "Kazakhstan",
    "url": `https://www.lukosgroup.kz/engineering/services/${service.id}`
  };
  

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {extra && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(extra)) }}
        />
      )}
      {/* Hero */}
      <section className="w-full bg-navy text-white">
        <div className="max-w-[1400px] mx-auto px-6 pt-32 pb-14 md:pt-40 md:pb-20 w-full">
          <nav aria-label="Навигация" className="flex flex-wrap items-center gap-2 text-white/60 text-sm mb-8">
            <Link href="/engineering" className="hover:text-white">Главная</Link>
            <span>/</span>
            <Link href="/engineering/services" className="hover:text-white">Услуги</Link>
            <span>/</span>
            <span className="text-white">{service.title}</span>
          </nav>
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.02] break-words">{service.title}</h1>
              <p className="mt-5 text-lg sm:text-xl text-white/75 max-w-[40rem] leading-relaxed">{service.shortDesc}</p>
            </div>
            {SERVICE_PHOTO[service.id] && (
              <div className="lg:col-span-5 relative aspect-[4/3]">
                <Image
                  src={SERVICE_PHOTO[service.id].src}
                  alt={SERVICE_PHOTO[service.id].alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
          {extra && <ServiceFacts content={extra} />}
        </div>
      </section>

      {/* Content */}
      <section className="w-full bg-white text-ink py-16 md:py-24 px-6">
        <div className="max-w-[1100px] mx-auto space-y-16">

          {/* Описание */}
          <motion.div
          >
            <p className="text-ink text-xl leading-relaxed">{service.fullDesc}</p>
          </motion.div>

          {extra && <ServiceIntro content={extra} />}
          {extra?.mandatory && <ServiceMandatory content={extra} />}

          {/* Когда необходимо */}
          {service.cases.length > 0 && !extra?.mandatory && (
            <motion.div
            >
              <h2 className="text-3xl md:text-4xl font-semibold mb-6">В каких случаях необходимо</h2>
              <ul className="grid md:grid-cols-2 gap-x-10 border-t border-rule">
                {service.cases.map((item) => (
                  <li key={item} className="py-4 border-b border-rule">{item}</li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Этапы */}
          {service.stages.length > 0 && (
            <motion.div
            >
              <h2 className="text-3xl md:text-4xl font-semibold mb-8">Этапы работы</h2>
              <div className="space-y-6">
                {service.stages.map((stage, i) => (
                  <div key={i} className="relative pl-8 border-l-2 border-ink">
                    <h3 className="font-semibold text-ink mb-3 text-lg">{stage.title}</h3>
                    <ul className="space-y-2">
                      {stage.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 text-graphite">
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {extra && <ServiceDeliverables content={extra} />}

          {/* Вывод */}
          {service.conclusion && !extra && (
            <motion.div
              className="p-6 bg-concrete rounded-sm border-l-4 border-navy"
            >
              <p className="text-ink font-medium leading-relaxed text-lg">{service.conclusion}</p>
            </motion.div>
          )}

          {extra && (
            <>
              <ServicePricing content={extra} />
              <ServicePerformer content={extra} />
              <ServiceFaq content={extra} />
              <ServiceRelated content={extra} />
            </>
          )}

          {/* Назад + CTA */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <Link
              href="/engineering/services"
              className="inline-flex items-center gap-2 px-6 py-3 border border-rule text-ink rounded-sm hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft size={18} />
              Все услуги
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}