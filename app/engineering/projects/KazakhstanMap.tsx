"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";



// Данные по областям (замени на реальные)
const regions = [
  { id: "KZ71", name: "Астана", projects: 520, color: "#3b82f6" },
  { id: "KZ75", name: "Алматы", projects: 380, color: "#8b5cf6" },
  { id: "KZ79", name: "Шымкент", projects: 260, color: "#ec4899" },
  { id: "KZ10", name: "Абайская область", projects: 40, color: "#06b6d4" },
  { id: "KZ11", name: "Акмолинская область", projects: 70, color: "#6366f1" },
  { id: "KZ15", name: "Актюбинская область", projects: 80, color: "#ef4444" },
  { id: "KZ19", name: "Алматинская область", projects: 170, color: "#14b8a6" },
  { id: "KZ23", name: "Атырауская область", projects: 100, color: "#a855f7" },
  { id: "KZ63", name: "Восточно-Казахстанская область", projects: 50, color: "#f97316" },
  { id: "KZ31", name: "Жамбылская область", projects: 150, color: "#84cc16" },
  { id: "KZ27", name: "Западно-Казахстанская область", projects: 70, color: "#22d3ee" },
  { id: "KZ35", name: "Карагандинская область", projects: 870, color: "#fb923c" },
  { id: "KZ39", name: "Костанайская область", projects: 50, color: "#c084fc" },
  { id: "KZ43", name: "Кызылординская область", projects: 120, color: "#4ade80" },
  { id: "KZ47", name: "Мангистауская область", projects: 90, color: "#4ade80" },
  { id: "KZ55", name: "Павлодарская область", projects: 50, color: "#4ade80" },
  { id: "KZ59", name: "Северо-Казахстанская область", projects: 30, color: "#4ade80" },
  { id: "KZ61", name: "Туркестанская область", projects: 200, color: "#4ade80" },
  { id: "KZ62", name: "Улытауская область", projects: 110, color: "#4ade80" },
  { id: "KZ33", name: "Жетысуская область", projects: 90, color: "#4ade80" },
];


export default function KazakhstanMap() {
  const [hoveredRegion, setHoveredRegion] = useState<typeof regions[0] | null>(null);
  const [svgContent, setSvgContent] = useState<string>("");

  const totalProjects = regions.reduce((sum, r) => sum + r.projects, 0);

  // Загружаем SVG
  useEffect(() => {
    fetch("/maps/kz.svg")
      .then(res => res.text())
      .then(text => {
        // Убираем фиксированные размеры, сохраняем viewBox
        const modifiedSvg = text
          .replace(/width="[^"]*"/, 'width="100%"')
          .replace(/height="[^"]*"/, 'height="100%"');
        setSvgContent(modifiedSvg);
      })
      .catch(err => console.error("Error loading map:", err));
  }, []);

  // Цвет региона по количеству проектов: от светло-голубого к тёмно-синему
  const maxProjects = Math.max(...regions.map((r) => r.projects));
  const shade = (n: number) => {
    // Корень вместо прямой пропорции: Карагандинская сильно впереди, и без этого остальные регионы сливаются в один цвет
    const t = 0.1 + 0.9 * Math.sqrt(n / maxProjects);
    const from = [219, 234, 254]; // blue-100
    const to = [30, 58, 138]; // blue-900
    const c = from.map((f, i) => Math.round(f + (to[i] - f) * t));
    return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
  };

  // Раскраска через CSS: переживает любые перерисовки React, без ручной правки DOM
  const mapCss =
    regions.map((r) => `#kz-map-container path#${r.id}{fill:${shade(r.projects)};cursor:pointer;stroke:#fff;stroke-width:1;transition:opacity .2s}`).join("") +
    (hoveredRegion
      ? `#kz-map-container path[id^="KZ"]{opacity:.7}#kz-map-container path#${hoveredRegion.id}{opacity:1;stroke:#f59e0b;stroke-width:2.5}`
      : "");

  // Наведение на компьютере, нажатие на телефоне
  const regionAt = (target: EventTarget) => {
    const el = target as Element;
    return el.tagName === "path" && el.id.startsWith("KZ") ? regions.find((r) => r.id === el.id) || null : null;
  };
  // Мышь: показываем при наведении. Палец: только по нажатию, без сброса синтетическими событиями
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") setHoveredRegion(regionAt(e.target));
  };
  const onPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") setHoveredRegion(null);
  };
  const onTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = regionAt(e.target);
    if (r) setHoveredRegion(r);
  };

  return (
    <section className="w-full bg-white py-16 px-6 border-b border-gray-200">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs md:text-sm text-gray-500 tracking-[0.2em] uppercase mb-4">
            ГЕОГРАФИЯ РАБОТ
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
            Проекты по регионам Казахстана
          </h2>
          <p className="text-gray-600 text-lg">
            Наведите или нажмите на регион, чтобы увидеть количество проектов
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-12 items-start">
  {/* Interactive SVG Map */}
  <div className="lg:col-span-2 bg-gradient-to-br from-blue-50 to-gray-50 rounded-2xl p-4 lg:p-8 border border-gray-200">
    <div className="relative w-full bg-white rounded-xl shadow-lg p-4 lg:p-6">
      {/* Tooltip */}
      {hoveredRegion && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none absolute top-2 lg:top-4 left-2 lg:left-4 bg-white shadow-xl rounded-xl p-2 lg:p-4 z-10 border-2"
          style={{ borderColor: shade(hoveredRegion.projects) }}
        >
          <p className="font-semibold text-gray-900 text-sm lg:text-lg mb-1">
            {hoveredRegion.name}
          </p>
          <p className="text-xl lg:text-3xl font-bold mb-1 text-blue-900">
            {hoveredRegion.projects}
          </p>
          <p className="text-xs lg:text-sm text-gray-500">проектов выполнено</p>
        </motion.div>
      )}

      <style>{mapCss}</style>
      {/* SVG Map */}
      {svgContent ? (
        <div
          id="kz-map-container"
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          onClick={onTap}
          dangerouslySetInnerHTML={{ __html: svgContent }}
          className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:max-h-[400px] sm:[&>svg]:max-h-[500px] lg:[&>svg]:max-h-[600px]"
        />
      ) : (
        <div className="w-full aspect-[4/3] flex items-center justify-center">
          <div className="animate-pulse text-gray-400">
            Загрузка карты...
          </div>
        </div>
      )}

      {/* Легенда */}
      <div className="mt-4 flex items-center gap-3 text-xs text-gray-500">
        <span>меньше проектов</span>
        <span className="h-2 flex-1 max-w-48 rounded-full" style={{ background: `linear-gradient(to right, ${shade(0)}, ${shade(maxProjects)})` }} />
        <span>больше</span>
      </div>
    </div>
  </div>

  {/* Regions List */}
  <div className="bg-gray-50 rounded-2xl p-4 lg:p-6 max-h-[400px] sm:max-h-[500px] lg:max-h-[600px] overflow-y-auto">
    <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-4 bg-gray-50 pb-2">
      Все регионы ({regions.length})
    </h3>
    
    <div className="space-y-2">
      {[...regions]
        .sort((a, b) => b.projects - a.projects)
        .map((region, index) => (
          <motion.div
            key={region.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.03 }}
            onMouseEnter={() => setHoveredRegion(region)}
            onMouseLeave={() => setHoveredRegion(null)}
            onClick={() => setHoveredRegion(region)}
            className={`p-3 lg:p-4 rounded-xl cursor-pointer transition-all ${
              hoveredRegion?.id === region.id
                ? 'bg-blue-100 shadow-md scale-105'
                : 'bg-white hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 lg:gap-3">
                <div
                  className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full"
                  style={{ backgroundColor: shade(region.projects) }}
                />
                <p className="font-medium text-gray-900 text-xs sm:text-sm">
                  {region.name}
                </p>
              </div>
              <p className="text-xl lg:text-2xl font-bold text-blue-900">
                {region.projects}
              </p>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-1.5 lg:h-2 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: shade(region.projects) }}
                initial={{ width: 0 }}
                animate={{ width: `${(region.projects / maxProjects) * 100}%` }}
                transition={{ duration: 0.8, delay: index * 0.03 }}
              />
            </div>
          </motion.div>
        ))}
    </div>
  </div>
</div>


        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center">
            <p className="text-4xl font-bold text-blue-900 mb-2">{totalProjects}+</p>
            <p className="text-sm text-gray-700">Всего проектов</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 text-center">
            <p className="text-4xl font-bold text-purple-900 mb-2">{regions.length}</p>
            <p className="text-sm text-gray-700">Регионов охвачено</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 text-center">
            <p className="text-4xl font-bold text-green-900 mb-2">100%</p>
            <p className="text-sm text-gray-700">Покрытие РК</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 text-center">
            <p className="text-4xl font-bold text-orange-900 mb-2">
              {Math.round(totalProjects / regions.length)}
            </p>
            <p className="text-sm text-gray-700">Среднее на регион</p>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        /* Custom scrollbar */
        div::-webkit-scrollbar {
          width: 6px;
        }
        div::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        div::-webkit-scrollbar-thumb {
          background: #3b82f6;
          border-radius: 10px;
        }
        div::-webkit-scrollbar-thumb:hover {
          background: #2563eb;
        }
      `}</style>
    </section>
  );
}