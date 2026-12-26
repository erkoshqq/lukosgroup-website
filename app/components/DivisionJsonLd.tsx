import { contactInfo, getPhones } from "./contactInfo";
import type { BrandKey } from "./brands";
import { services as engServices } from "../engineering/services/data";
import { categories as techCategories } from "../technologies/data";
import { services as maintServices } from "../maintenance/data";

const BASE = "https://www.lukosgroup.kz";

// Перечень услуг направления: попадает в разметку как каталог предложений.
function offers(brand: BrandKey): { name: string; url: string }[] {
  if (brand === "engineering") return engServices.map((s) => ({ name: s.title, url: `${BASE}/engineering/services/${s.id}` }));
  if (brand === "technologies") return techCategories.map((c) => ({ name: c.title, url: `${BASE}/technologies/products/${c.slug}` }));
  return maintServices.map((s) => ({ name: s.title, url: `${BASE}/maintenance/services#${s.slug}` }));
}

// Данные о компании для поисковиков: местная организация с адресом, часами работы,
// телефонами направления и перечнем услуг.
export default function DivisionJsonLd({
  brand,
  name,
  description,
}: {
  brand: BrandKey;
  name: string;
  description: string;
}) {
  const phones = getPhones(brand);
  const list = offers(brand);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": brand === "technologies" ? "LocalBusiness" : "ProfessionalService",
    "@id": `${BASE}/${brand}#organization`,
    name,
    description,
    url: `${BASE}/${brand}`,
    image: `${BASE}/${brand}/opengraph-image.png`,
    parentOrganization: { "@type": "Organization", name: "LUKOS GROUP", url: BASE },
    email: contactInfo.email.label,
    telephone: phones[0].href.replace("tel:", ""),
    contactPoint: phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.href.replace("tel:", ""),
      contactType: "customer service",
      availableLanguage: ["Russian", "Kazakh"],
    })),
    address: {
      "@type": "PostalAddress",
      addressCountry: "KZ",
      addressRegion: "Карагандинская область",
      addressLocality: "Караганда",
      streetAddress: "район им. Казыбек би, ул. Орлова, стр. 113/2",
    },
    geo: { "@type": "GeoCoordinates", latitude: 49.777178, longitude: 73.092175 },
    hasMap: contactInfo.address.href,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    areaServed: { "@type": "Country", name: "Казахстан" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Услуги ${name}`,
      itemListElement: list.map((o) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: o.name, url: o.url },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
