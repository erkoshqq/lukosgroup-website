// Контакты группы компаний — единый источник для страниц "Контакты" направлений.
export const contactInfo = {
  phones: [
    { label: "+7 (708) 953-71-78", href: "tel:+77089537178" },
    { label: "+7 (775) 275-99-19", href: "tel:+77752759919" },
    { label: "+7 (778) 264-92-43", href: "tel:+77782649243" },
  ],
  email: { label: "info@lukosgroup.kz", href: "mailto:info@lukosgroup.kz" },
  address: {
    label: "г. Караганда, район им. Казыбек би ул. Орлова, стр. 113/2",
    href: "https://go.2gis.com/dMrav",
  },
  hours: ["Пн-Пт: 9:00 - 18:00", "Сб-Вс: Выходной"],
};

// Телефоны по направлениям. Engineering и группа используют общие contactInfo.phones.
const mk = (digits: string) => {
  // digits: 10 цифр без кода страны, напр. "7085948981"
  return {
    label: `+7 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`,
    href: `tel:+7${digits}`,
    wa: `https://wa.me/7${digits}`,
  };
};

export const divisionPhones = {
  technologies: [mk("7085948981")],
  maintenance: [mk("7029078646"), mk("7082586688"), mk("7003724527")],
} as const;

export type PhoneItem = { label: string; href: string; wa?: string };

export function getPhones(brand?: string): PhoneItem[] {
  if (brand === "technologies") return [...divisionPhones.technologies];
  if (brand === "maintenance") return [...divisionPhones.maintenance];
  return contactInfo.phones.map((p) => ({ ...p, wa: p.href.replace("tel:+", "https://wa.me/") }));
}
