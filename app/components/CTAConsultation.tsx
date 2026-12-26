"use client";

import { usePathname } from "next/navigation";
import DivisionCTA from "./DivisionCTA";

// На странице «Контакты» своя форма заявки, второй блок с формой там не нужен
export default function CTAConsultation() {
  const pathname = usePathname();
  if (pathname === "/engineering/contact") return null;
  return <CTAConsultationBlock />;
}

function CTAConsultationBlock() {
  return (
    <DivisionCTA
      brand="engineering"
      division="Lukos Engineering"
      title="Расскажите об объекте"
      text="Инженер перезвонит в течение часа в рабочее время, уточнит задачу и назовёт срок и стоимость обследования."
      benefits={[
        "Подскажем, какие работы нужны именно вашему объекту",
        "Назовём срок и стоимость до выезда",
        "Объясним, какие документы подготовить",
      ]}
      placeholder="Адрес, назначение и площадь объекта, зачем нужно обследование"
    />
  );
}
