"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, ChevronDown } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { getPhones } from "./contactInfo";
import type { BrandKey } from "./brands";

// Список номеров: звонок + WhatsApp по каждому. Используется в шапке и в круглой кнопке.
export function PhoneList({ brand, onPick }: { brand: BrandKey; onPick?: () => void }) {
  const phones = getPhones(brand);
  return (
    <ul className="space-y-1">
      {phones.map((ph) => (
        <li key={ph.href} className="flex items-center gap-2">
          <a
            href={ph.href}
            onClick={onPick}
            className="flex-1 flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-blue-300 shrink-0" />
            <span className="text-base">{ph.label}</span>
          </a>
          {ph.wa && (
            <a
              href={ph.wa}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onPick}
              title={`WhatsApp ${ph.label}`}
              aria-label={`Написать в WhatsApp на ${ph.label}`}
              className="w-10 h-10 shrink-0 rounded-lg flex items-center justify-center text-green-400 hover:bg-white/10 transition-colors"
            >
              <WhatsAppIcon />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

// Кнопка «Позвонить» в шапке. Один номер - сразу звонок, несколько - выпадающий список.
// brand="group" - для главной группы: номера всех трёх направлений с подписями
const GROUP_SECTIONS: { brand: BrandKey; title: string }[] = [
  { brand: "engineering", title: "Engineering - обследование" },
  { brand: "technologies", title: "Technologies - оборудование" },
  { brand: "maintenance", title: "Maintenance - сервис" },
];

export default function CallMenu({ brand, compact = false }: { brand: BrandKey | "group"; compact?: boolean }) {
  const phones = brand === "group" ? [] : getPhones(brand);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const buttonClass = compact
    ? "w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
    : "flex items-center gap-2 text-lg font-medium rounded-lg bg-white/10 hover:bg-white/20 px-4 py-2 transition-colors whitespace-nowrap";

  if (brand !== "group" && phones.length === 1) {
    const ph = phones[0];
    return (
      <a href={ph.href} className={buttonClass} aria-label={`Позвонить ${ph.label}`}>
        <Phone className="w-5 h-5" />
        {!compact && <span>{ph.label}</span>}
      </a>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={buttonClass}
        aria-expanded={open}
        aria-label="Позвонить"
      >
        <Phone className="w-5 h-5" />
        {!compact && (
          <>
            <span>Позвонить</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </>
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-3 w-72 bg-blue-950/95 backdrop-blur-md rounded-sm shadow-2xl border border-white/10 p-2 text-white z-50">
          {brand === "group" ? (
            GROUP_SECTIONS.map((sec) => (
              <div key={sec.brand} className="not-first:mt-2 not-first:pt-2 not-first:border-t not-first:border-white/10">
                <p className="px-3 pt-1 pb-1 text-xs uppercase tracking-widest text-blue-300">{sec.title}</p>
                <PhoneList brand={sec.brand} onPick={() => setOpen(false)} />
              </div>
            ))
          ) : (
            <PhoneList brand={brand} onPick={() => setOpen(false)} />
          )}
        </div>
      )}
    </div>
  );
}
