// Проекты Lukos Engineering. Без городов и названий заказчиков: по фото и тексту
// нельзя определить объект. Таблички, вывески и номера на фото размыты.
// Фото лежат в public/projects/<год>/, WebP до 1600 px, без метаданных.

export const SERVICE = {
  inspection: "Техническое обследование",
  ndt: "Дефектоскопия",
  lab: "Лабораторные испытания",
  geodetic: "Геодезическая съёмка",
  calculation: "Поверочный расчёт",
  geological: "Геологические изыскания",
} as const;

export type Project = {
  id: string;
  title: string;
  year: string;
  description: string;
  services: string[];
  works: string[];
  images: string[];
};

const W = {
  visual: "Визуальный осмотр",
  measure: "Обмерные работы",
  concreteBrick: "Определение прочности бетона железобетонных и кирпичных конструкций неразрушающим методом",
  concrete: "Определение прочности бетона железобетонных конструкций неразрушающим методом",
  concreteFull: "Определение прочности бетона, толщины защитного слоя и влажности бетона железобетонных конструкций неразрушающим методом",
  metal: "Определение характеристик металла неразрушающими методами (ультразвуковая толщинометрия и измерение твёрдости)",
  welds: "Контроль качества сварных соединений неразрушающими методами (визуально-измерительный, ультразвуковой, магнитопорошковый и капиллярный контроль)",
  thermal: "Теплотехнический расчёт ограждающих конструкций",
  calc: "Выполнение поверочного расчёта",
  geodesy: "Геодезическая съёмка",
};

const { inspection, ndt, geodetic, calculation } = SERVICE;
const img = (year: string, ...names: string[]) => names.map((n) => `/projects/${year}/${n}.webp`);

export const projects: Project[] = [
  {
    id: "2026-10",
    title: "Металлокаркасные сооружения технологического назначения",
    year: "2026",
    description: "Обследование металлокаркасных навесов и сооружений: контроль металла и сварных швов, поверочный расчёт, геодезическая съёмка.",
    services: [inspection, ndt, calculation, geodetic],
    works: [W.visual, W.measure, W.metal, W.welds, W.calc, W.geodesy],
    images: img("2026", "10-a", "10-b"),
  },
  {
    id: "2026-08",
    title: "Металлоконструкции сливной эстакады",
    year: "2026",
    description: "Обследование металлоконструкций эстакады: толщинометрия и твёрдость металла, четыре метода контроля сварных швов, поверочный расчёт.",
    services: [inspection, ndt, calculation],
    works: [W.visual, W.measure, W.metal, W.welds, W.calc],
    images: img("2026", "08"),
  },
  {
    id: "2026-12",
    title: "Резервуары и ёмкостные сооружения промышленного назначения",
    year: "2026",
    description: "Обследование резервуаров и их оснований: прочность и состояние бетона, характеристики металла ёмкостей, контроль сварных швов.",
    services: [inspection, ndt],
    works: [W.visual, W.measure, W.concreteFull, W.metal, W.welds],
    images: img("2026", "12"),
  },
  {
    id: "2026-05",
    title: "Гараж арочного типа",
    year: "2026",
    description: "Обследование металлического арочного здания: толщинометрия и твёрдость металла, контроль сварных швов, теплотехнический и поверочный расчёты.",
    services: [inspection, ndt, calculation],
    works: [W.visual, W.measure, W.metal, W.welds, W.thermal, W.calc],
    images: img("2026", "05-a", "05-b"),
  },
  {
    id: "2026-01",
    title: "Здание общественного назначения",
    year: "2026",
    description: "Обследование многоэтажного здания: прочность бетона и кирпичной кладки, геодезическая съёмка и поверочный расчёт несущих конструкций.",
    services: [inspection, geodetic, calculation],
    works: [W.visual, W.measure, W.concreteBrick, W.geodesy, W.calc],
    images: img("2026", "01-a", "01-b", "01-c"),
  },
  {
    id: "2026-06",
    title: "Административно-бытовой корпус",
    year: "2026",
    description: "Обследование АБК: прочность, защитный слой и влажность бетона, теплотехнический и поверочный расчёты, геодезическая съёмка.",
    services: [inspection, calculation, geodetic],
    works: [W.visual, W.measure, W.concreteFull, W.thermal, W.calc, W.geodesy],
    images: img("2026", "06"),
  },
  {
    id: "2026-07",
    title: "Производственный корпус",
    year: "2026",
    description: "Обследование производственного здания: прочность, защитный слой и влажность бетона, теплотехнический и поверочный расчёты, геодезическая съёмка.",
    services: [inspection, calculation, geodetic],
    works: [W.visual, W.measure, W.concreteFull, W.thermal, W.calc, W.geodesy],
    images: img("2026", "07"),
  },
  {
    id: "2026-03",
    title: "Воздушные линии электропередачи",
    year: "2026",
    description: "Обследование опор воздушных линий, измерение сопротивления заземления и тепловизионный осмотр трансформаторной подстанции.",
    services: [inspection],
    works: [
      W.visual,
      W.measure,
      "Определение прочности железобетонных и деревянных конструкций неразрушающим методом",
      "Измерение сопротивления заземления опор и электроустановок",
      "Тепловизионный осмотр трансформаторной подстанции",
    ],
    images: img("2026", "03"),
  },
  {
    id: "2026-11",
    title: "Сооружение специального назначения",
    year: "2026",
    description: "Обследование железобетонных конструкций сооружения: прочность, защитный слой и влажность бетона, поверочный расчёт, геодезическая съёмка.",
    services: [inspection, calculation, geodetic],
    works: [W.visual, W.measure, W.concreteFull, W.calc, W.geodesy],
    images: img("2026", "11"),
  },
  {
    id: "2026-04",
    title: "Общеобразовательная школа",
    year: "2026",
    description: "Визуально-инструментальное обследование здания школы с обмерными работами.",
    services: [inspection],
    works: [W.visual, W.measure],
    images: img("2026", "04"),
  },
  {
    id: "2026-09",
    title: "Пруд-испаритель",
    year: "2026",
    description: "Обследование и обмеры пруда-испарителя для сбора и естественного испарения вод.",
    services: [inspection],
    works: [W.visual, W.measure],
    images: img("2026", "09"),
  },
  // Ниже - без фото: по снимкам объект можно узнать
  {
    id: "2026-02",
    title: "Производственное здание лаборатории",
    year: "2026",
    description: "Обследование производственного здания: прочность бетона железобетонных конструкций и поверочный расчёт.",
    services: [inspection, calculation],
    works: [W.visual, W.measure, W.concrete, W.calc],
    images: [],
  },
  {
    id: "2026-13",
    title: "Административные здания (2 объекта)",
    year: "2026",
    description: "Обследование двух административных зданий: прочность бетона и кирпичной кладки, теплотехнический расчёт ограждающих конструкций.",
    services: [inspection],
    works: [W.visual, W.measure, W.concreteBrick, W.thermal],
    images: [],
  },
];
