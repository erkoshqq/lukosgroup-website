// Фото к услугам Engineering: реальные снимки наших инженеров и объектов.
// В data.ts у всех услуг одна и та же картинка, поэтому берём отсюда.
export const SERVICE_PHOTO: Record<string, { src: string; alt: string }> = {
  "technical-inspection": { src: "/images/soinaipribor2.jpg", alt: "Инженер Lukos определяет прочность стены прибором" },
  defectoscopy: { src: "/images/spinaipribor.jpg", alt: "Инженер Lukos проводит замеры на металлоконструкции" },
  "laboratory-tests": { src: "/images/pribor1.jpg", alt: "Испытание кладки прибором неразрушающего контроля" },
  "geodetic-survey": { src: "/images/nursipribor.jpg", alt: "Геодезическая съёмка электронным тахеометром" },
  "verification-calculation": { src: "/projects/2024/18.webp", alt: "Антенно-мачтовое сооружение, для которого выполнен поверочный расчёт" },
  "geological-survey": { src: "/projects/2026/09.webp", alt: "Обследование грунтового сооружения" },
};
