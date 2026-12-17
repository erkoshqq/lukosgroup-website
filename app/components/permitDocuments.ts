// Разрешительные документы Engineering (ТОО «LKS Engineering»).
// Чтобы добавить скан: положите файл в public/certificates и впишите путь в images.
// Документ без сканов показывается карточкой с реквизитами, без превью.

export interface PermitDocument {
  id: string;
  kind: "Лицензия" | "Аккредитация" | "Аттестат" | "Сертификат";
  title: string;
  scope: string;
  number: string;
  issued: string;
  validUntil?: string;
  issuer?: string;
  images: string[];
}

export const PERMIT_HOLDER = "ТОО «LKS Engineering», БИН 220240040704";

export const LICENSE_SURVEY = {
  number: "25031217",
  date: "08.09.2025",
  summary: "Государственная лицензия на изыскательскую деятельность, I класс",
};

export const permitDocuments: PermitDocument[] = [
  {
    id: "accreditation-inspection",
    kind: "Аккредитация",
    title: "Техническое обследование зданий и сооружений",
    scope: "Экспертные работы по техническому обследованию надёжности и устойчивости зданий и сооружений, I и II уровни ответственности",
    number: "KZ37VWC00275894",
    issued: "07.04.2026",
    validUntil: "07.04.2028",
    issuer: "Комитет по делам строительства и ЖКХ МПС РК",
    images: ["/certificates/accreditation-2026.jpg"],
  },
  {
    id: "license-survey",
    kind: "Лицензия",
    title: "Изыскательская деятельность, I класс",
    scope: "Инженерно-геологические и гидрогеологические работы, инженерно-геодезические работы: топосъёмка, разбивочные работы, планово-высотные сети",
    number: LICENSE_SURVEY.number,
    issued: LICENSE_SURVEY.date,
    issuer: "Управление ГАСК Карагандинской области",
    images: ["/certificates/2.jpg", "/certificates/1.jpg"],
  },
  {
    id: "accreditation-supervision",
    kind: "Аккредитация",
    title: "Технический надзор",
    scope: "Инжиниринговые услуги по техническому надзору на технически и технологически сложных объектах I уровня ответственности",
    number: "KZ41VWC00252736",
    issued: "07.08.2025",
    validUntil: "07.08.2027",
    issuer: "Комитет по делам строительства и ЖКХ МПС РК",
    images: ["/certificates/5.jpg"],
  },
  {
    id: "attestat-pb",
    kind: "Аттестат",
    title: "Промышленная безопасность",
    scope: "Экспертиза промышленной безопасности технологий, технических устройств и материалов на опасных производственных объектах",
    number: "KZ81VEK00017219",
    issued: "03.12.2024",
    validUntil: "03.12.2029",
    issuer: "Комитет промышленной безопасности МЧС РК",
    images: ["/certificates/3.jpg"],
  },
  {
    id: "iso-9001",
    kind: "Сертификат",
    title: "ISO 9001 - система менеджмента качества",
    scope: "Соответствие СТ РК ISO 9001-2016 (ISO 9001:2015)",
    number: "KZ.Q.01.0720.C25.14966",
    issued: "04.09.2025",
    validUntil: "04.09.2028",
    images: ["/certificates/8.jpg"],
  },
  {
    id: "iso-45001",
    kind: "Сертификат",
    title: "ISO 45001 - безопасность труда и охрана здоровья",
    scope: "Соответствие СТ РК ISO 45001-2019 (ISO 45001:2018)",
    number: "KZ.Q.01.0720.C25.14967",
    issued: "04.09.2025",
    validUntil: "04.09.2028",
    images: ["/certificates/7.jpg"],
  },
];
