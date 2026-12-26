"use client";

import { MotionConfig } from "framer-motion";

// Анимации появления блоков при прокрутке выглядели шаблонно. Оставляем только прозрачность:
// сдвиги и масштаб framer-motion отключены по всему сайту.
export default function MotionSettings({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="always">{children}</MotionConfig>;
}
