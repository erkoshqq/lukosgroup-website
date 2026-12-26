// Фото к услугам Engineering: реальные снимки наших инженеров и объектов.
// В data.ts у всех услуг одна и та же картинка, поэтому берём отсюда.
export const SERVICE_PHOTO: Record<string, { src: string; alt: string }> = {
  "technical-inspection": { src: "/images/soinaipribor2.jpg", alt: "Инженер Lukos определяет прочность стены прибором" },
  defectoscopy: { src: "/images/team/tolshchinometriya-balka.webp", alt: "Ультразвуковая толщинометрия стальной балки" },
  "laboratory-tests": { src: "/images/team/ispytanie-betona.webp", alt: "Испытание бетона в шурфе прибором неразрушающего контроля" },
  "geodetic-survey": { src: "/images/team/geodeziya-ceh.webp", alt: "Геодезическая съёмка тахеометром в цехе" },
  "verification-calculation": { src: "/projects/2024/18.webp", alt: "Антенно-мачтовое сооружение, для которого выполнен поверочный расчёт" },
  "geological-survey": { src: "/images/team/georadar-vorota.webp", alt: "Георадарное обследование грунта" },
};
