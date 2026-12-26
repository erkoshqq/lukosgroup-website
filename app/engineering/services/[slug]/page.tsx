import { notFound } from "next/navigation";
import { services } from "../data";
import ServiceDetailPage from "./ServiceDetailPage";
import BreadcrumbJsonLd from "../../../components/BreadcrumbJsonLd"

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) return {};
  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    alternates: { canonical: `https://www.lukosgroup.kz/engineering/services/${service.id}` },
    openGraph: {
      images: [{ url: '/engineering/opengraph-image.png', width: 1200, height: 630 }],
      title: service.seo.title,
      description: service.seo.description,
      url: `https://www.lukosgroup.kz/engineering/services/${service.id}`,
      siteName: "LUKOS GROUP",
      locale: "ru_KZ",
      type: "website",
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) notFound();
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Lukos Engineering", path: "/engineering" }, { name: "Услуги", path: "/engineering/services" }, { name: service.title, path: `/engineering/services/${service.id}` }]} />
      <ServiceDetailPage slug={slug} />
    </>
  );
}