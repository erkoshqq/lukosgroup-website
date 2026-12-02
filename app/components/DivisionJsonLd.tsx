import { contactInfo, getPhones } from "./contactInfo";
import type { BrandKey } from "./brands";

// Данные об организации для поисковиков: название, телефоны направления, адрес.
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    parentOrganization: {
      "@type": "Organization",
      name: "LUKOS GROUP",
      url: "https://www.lukosgroup.kz",
    },
    description,
    url: `https://www.lukosgroup.kz/${brand}`,
    email: contactInfo.email.label,
    telephone: phones.map((p) => p.href.replace("tel:", "")),
    contactPoint: phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.href.replace("tel:", ""),
      contactType: "customer service",
      availableLanguage: ["Russian", "Kazakh"],
    })),
    address: {
      "@type": "PostalAddress",
      addressCountry: "KZ",
      addressLocality: "Караганда",
      streetAddress: "район им. Казыбек би ул. Орлова, стр. 113/2",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
