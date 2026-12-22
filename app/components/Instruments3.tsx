"use client";
import { equipment } from "./instrumentsData";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";


// данные в instrumentsData.ts

// Приборы без фото не показываем


export default function EquipmentAppleDock() {
  const [centerIndex, setCenterIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const totalItems = equipment.length;

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const accumulatedDelta = useRef(0);
  const isHorizontalSwipe = useRef(false);

  /* Detect mobile */
  useEffect(() => {
    const detect = () => setIsMobile(window.innerWidth < 768);
    detect();
    window.addEventListener("resize", detect);
    return () => window.removeEventListener("resize", detect);
  }, []);

  /* Touch handlers - только для карусели */
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    accumulatedDelta.current = 0;
    isHorizontalSwipe.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    
    const deltaX = Math.abs(currentX - touchStartX.current);
    const deltaY = Math.abs(currentY - touchStartY.current);

    // Определяем направление только один раз при первом движении
    if (!isHorizontalSwipe.current && (deltaX > 10 || deltaY > 10)) {
      isHorizontalSwipe.current = deltaX > deltaY;
    }

    // Если горизонтальный свайп - блокируем скролл и переключаем
    if (isHorizontalSwipe.current) {
      e.preventDefault();
      e.stopPropagation();
      
      const deltaMove = touchStartX.current - currentX;
      accumulatedDelta.current = deltaMove;

      const threshold = 50;

      if (Math.abs(accumulatedDelta.current) >= threshold) {
        const direction = accumulatedDelta.current > 0 ? 1 : -1;
        setCenterIndex((prev) => (prev + direction + totalItems) % totalItems);
        touchStartX.current = currentX;
        accumulatedDelta.current = 0;
      }
    }
    // Если вертикальный - ничего не делаем, позволяем скроллить
  };

  const handleTouchEnd = () => {
    touchStartX.current = 0;
    touchStartY.current = 0;
    accumulatedDelta.current = 0;
    isHorizontalSwipe.current = false;
  };

  const handlePrev = () =>
    setCenterIndex((prev) => (prev - 1 + totalItems) % totalItems);

  const handleNext = () =>
    setCenterIndex((prev) => (prev + 1) % totalItems);

  /* Keyboard */
  useEffect(() => {
    // Стрелки клавиатуры листают карусель, но не мешают вводу в формах
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
      if (e.key === "ArrowLeft") setCenterIndex((prev) => (prev - 1 + totalItems) % totalItems);
      if (e.key === "ArrowRight") setCenterIndex((prev) => (prev + 1) % totalItems);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [totalItems]);

  /* Oval layout */
  const getItemStyle = (index: number) => {
    let diff = index - centerIndex;
    if (diff > totalItems / 2) diff -= totalItems;
    if (diff < -totalItems / 2) diff += totalItems;

    const angle = (diff / totalItems) * Math.PI * 2;

    const radiusX = isMobile ? 160 : 300;
    const radiusY = isMobile ? 50 : 80;

    return {
      x: Math.sin(angle) * radiusX,
      y: Math.cos(angle) * radiusY,
      scale: isMobile
        ? 0.55 + 0.25 * Math.cos(angle)
        : 0.6 + 0.3 * Math.cos(angle),
      opacity: 0.55 + 0.45 * Math.cos(angle),
      zIndex: Math.round((0.6 + Math.cos(angle)) * 100),
      rad: angle,
    };
  };

  const currentEquipment = equipment[centerIndex];

  return (
    <section className="min-h-screen w-full bg-gray-900 py-16 px-4 overflow-x-clip">
      {/* HEADER */}
      <div className="max-w-[1600px] mx-auto text-center text-white mb-8">
        <h2 className="text-3xl md:text-5xl font-semibold mb-2">
          Современная приборная база
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          {totalItems} единиц высокоточного оборудования
        </p>
      </div>

      {/* OVAL - только здесь обрабатываем touch */}
      <div
        className="relative h-[350px] md:h-[500px] flex items-center justify-center touch-none"
        style={{ perspective: "1500px" }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {equipment.map((item, index) => {
          const { x, y, scale, opacity, zIndex, rad } = getItemStyle(index);
          const isCenter = index === centerIndex;

          return (
            <motion.div
              key={item.id}
              className="absolute cursor-pointer pointer-events-auto"
              style={{ zIndex }}
              animate={{ x, y, scale, opacity, z: Math.cos(rad) * 100 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={() => setCenterIndex(index)}
            >
              <div
                className={`relative rounded-sm overflow-hidden shadow-xl ${
                  isMobile
                    ? isCenter ? "w-44 h-44" : "w-32 h-32"
                    : isCenter ? "w-72 h-72" : "w-56 h-56"
                }`}
              >
                <Image
                  fill
                  sizes={isCenter ? "288px" : "224px"}
                  src={item.img} 
                  alt={item.name} 
                  className="object-cover"
                  draggable={false}
                  onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                />
                {isCenter && (
                  <div className="absolute inset-0 ring-4 ring-blue-500 ring-opacity-60 rounded-sm pointer-events-none" />
                )}
              </div>
            </motion.div>
          );
        })}

        {!isMobile && (
          <>
            <button onClick={handlePrev} aria-label="Предыдущий прибор" className="absolute left-4 z-50 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
              <ChevronLeft className="w-7 h-7 text-white" />
            </button>
            <button onClick={handleNext} aria-label="Следующий прибор" className="absolute right-4 z-50 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
              <ChevronRight className="w-7 h-7 text-white" />
            </button>
          </>
        )}
      </div>

      {/* INFO - не блокируем touch здесь */}
      <div className="mt-10 max-w-xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentEquipment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 text-white p-6 rounded-sm text-center"
          >
            <h3 className="text-2xl font-bold mb-2">{currentEquipment.name}</h3>
            <p className="text-blue-400 mb-2">{currentEquipment.category}</p>
            <p className="text-gray-300 mb-3">{currentEquipment.description}</p>
            <ul className="list-disc list-inside text-left text-gray-300 space-y-1">
              {currentEquipment.specs.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hint for mobile */}
      {isMobile && (
        <div className="text-center mt-6 text-gray-500 text-sm">
          Свайпайте влево/вправо для переключения
        </div>
      )}
    </section>
  );
}