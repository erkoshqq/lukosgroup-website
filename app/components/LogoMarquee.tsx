"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

export interface MarqueeItem {
  name: string;
  // Путь к логотипу в /public. Если не задан - показываем название текстом.
  logo?: string;
}

// Бесконечная лента логотипов в стиле сайта: ячейки через линейки, логотипы в сером, цветные при наведении.
// - набор повторяется `copies` раз, лента сдвигается ровно на один набор: цикл бесшовный на любом экране;
// - скорость не зависит от числа логотипов (secondsPerItem на логотип);
// - пауза при наведении и кнопкой (движущийся контент должен останавливаться);
// - при prefers-reduced-motion лента стоит (см. globals.css).
export default function LogoMarquee({
  items,
  secondsPerItem = 4,
  copies = 4,
}: {
  items: MarqueeItem[];
  secondsPerItem?: number;
  copies?: number;
}) {
  const [paused, setPaused] = useState(false);
  const style = {
    animationDuration: `${items.length * secondsPerItem}s`,
    animationPlayState: paused ? "paused" : undefined,
    "--marquee-shift": `-${100 / copies}%`,
  } as CSSProperties;

  return (
    <div>
      <div className="marquee relative overflow-hidden border-y border-rule [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max" style={style}>
          {Array.from({ length: copies }).map((_, copyIndex) => (
            <ul key={copyIndex} className="flex shrink-0" aria-hidden={copyIndex > 0 ? true : undefined}>
              {items.map((item) => (
                <li
                  key={item.name}
                  className="relative w-44 md:w-56 h-24 md:h-28 shrink-0 border-r border-rule grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition"
                >
                  {item.logo ? (
                    <Image
                      fill
                      sizes="224px"
                      unoptimized={item.logo.endsWith(".svg")}
                      src={item.logo}
                      alt={copyIndex > 0 ? "" : item.name}
                      className="object-contain p-6 md:p-8"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center font-cond text-xl font-semibold text-graphite text-center px-4">
                      {item.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-6 mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="marquee-toggle text-sm text-graphite underline underline-offset-4 hover:text-ink"
        >
          {paused ? "Запустить ленту" : "Остановить ленту"}
        </button>
      </div>
    </div>
  );
}
