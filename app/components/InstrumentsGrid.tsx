"use client";

import Image from "next/image";
import { useState } from "react";
import { equipment } from "./instrumentsData";

// Приборы списком с фото. Сначала 8, остальные по кнопке. Порядок из instrumentsData.ts.
const FIRST = 8;

export default function InstrumentsGrid() {
  const [all, setAll] = useState(false);
  const list = all ? equipment : equipment.slice(0, FIRST);

  return (
    <section className="w-full bg-white text-ink py-20 md:py-28 px-6 border-t border-rule">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12">
          <h2 className="lg:col-span-6 text-4xl md:text-5xl font-semibold leading-[1.05]">Собственные приборы</h2>
          <p className="lg:col-span-5 lg:col-start-8 text-lg text-graphite leading-relaxed">
            Все замеры делаем своим оборудованием: {equipment.length} приборов неразрушающего контроля,
            геодезии и лабораторных испытаний.
          </p>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {list.map((item) => (
            <li key={item.id}>
              <div className="relative aspect-square bg-concrete">
                <Image src={item.img} alt={item.name} fill sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 45vw" className="object-contain p-6 mix-blend-multiply" />
              </div>
              <h3 className="mt-3 font-semibold leading-snug">{item.name}</h3>
              <p className="mt-1 text-sm text-graphite leading-snug">{item.category}</p>
            </li>
          ))}
        </ul>

        {equipment.length > FIRST && (
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            aria-expanded={all}
            className="mt-12 px-6 py-3 border border-ink font-medium rounded-sm hover:bg-ink hover:text-white transition-colors"
          >
            {all ? "Свернуть" : `Показать все ${equipment.length}`}
          </button>
        )}
      </div>
    </section>
  );
}
