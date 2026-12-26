"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { equipment } from "./instrumentsData";

// Карусель приборов в новом стиле: слева крупное фото выбранного прибора, справа его карточка,
// снизу лента миниатюр. Листается стрелками, клавишами ← →, свайпом и кликом по миниатюре.
// Порядок приборов задан в instrumentsData.ts (Стрела-П первой).
export default function InstrumentsCarousel() {
  const [index, setIndex] = useState(0);
  const total = equipment.length;
  const item = equipment[index];
  const stripRef = useRef<HTMLUListElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + total) % total), [total]);

  // Держим выбранную миниатюру в поле зрения ленты, не прокручивая саму страницу
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [index]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  return (
    <section
      className="w-full bg-white text-ink py-20 md:py-28 px-6 border-t border-rule"
      aria-roledescription="карусель"
      aria-label="Приборы"
      onKeyDown={onKey}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12">
          <h2 className="lg:col-span-6 text-4xl md:text-5xl font-semibold leading-[1.05]">Собственные приборы</h2>
          <p className="lg:col-span-5 lg:col-start-8 text-lg text-graphite leading-relaxed">
            Все замеры делаем своим оборудованием: {total} приборов неразрушающего контроля, геодезии и
            лабораторных испытаний.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Фото выбранного прибора */}
          <div
            className="lg:col-span-7 relative aspect-[4/3] bg-concrete select-none"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <Image
              key={item.id}
              src={item.img}
              alt={item.name}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-contain p-8 md:p-14 mix-blend-multiply animate-[fadein_200ms_ease-out]"
              priority={index === 0}
            />
            <div className="absolute left-0 right-0 bottom-0 flex items-center justify-between p-4 md:p-5">
              <span className="font-cond text-lg tabular-nums text-graphite" aria-live="polite">
                {index + 1} из {total}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Предыдущий прибор"
                  className="w-12 h-12 flex items-center justify-center bg-white border border-rule hover:border-ink focus-visible:outline-2 focus-visible:outline-navy"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Следующий прибор"
                  className="w-12 h-12 flex items-center justify-center bg-navy text-white hover:bg-[#1d3866] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Карточка прибора */}
          <div className="lg:col-span-5 flex flex-col">
            <p className="text-graphite">{item.category}</p>
            <h3 className="mt-2 font-cond text-4xl md:text-5xl font-semibold leading-[1.05]">{item.name}</h3>
            <p className="mt-5 text-lg leading-relaxed">{item.description}</p>
            {item.specs?.length > 0 && (
              <ul className="mt-8 border-t border-rule">
                {item.specs.map((s: string) => (
                  <li key={s} className="py-3 border-b border-rule">{s}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Лента миниатюр */}
        <ul
          ref={stripRef}
          className="mt-10 flex gap-3 overflow-x-auto pb-3 snap-x [scrollbar-width:thin]"
          aria-label="Все приборы"
        >
          {equipment.map((e, i) => (
            <li key={e.id} className="snap-start shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-current={i === index}
                aria-label={e.name}
                className={`block w-28 md:w-32 text-left focus-visible:outline-2 focus-visible:outline-navy ${
                  i === index ? "" : "opacity-60 hover:opacity-100"
                }`}
              >
                <div className={`relative aspect-square bg-concrete border-b-4 ${i === index ? "border-navy" : "border-transparent"}`}>
                  <Image src={e.img} alt="" fill sizes="128px" className="object-contain p-3 mix-blend-multiply" />
                </div>
                <span className="mt-2 block text-sm leading-snug line-clamp-2">{e.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
