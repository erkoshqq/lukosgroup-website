"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageSquare, FileText, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { brands, type BrandKey } from "./brands";
import { PhoneList } from "./CallMenu";

// Круглая кнопка в углу: номера своего направления (звонок + WhatsApp) и переход к заявке.
export default function BitrixWidget({ brand }: { brand: BrandKey }) {
  const [isOpen, setIsOpen] = useState(false);
  const config = brands[brand];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="mb-3 w-72 bg-gray-900 text-white rounded-2xl shadow-2xl border border-white/10 p-3"
          >
            <p className="px-3 pt-1 pb-2 text-xs uppercase tracking-widest text-gray-400">
              Позвонить или написать
            </p>
            <PhoneList brand={brand} onPick={() => setIsOpen(false)} />
            <Link
              href={config.ctaHref}
              onClick={() => setIsOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-600 px-3 py-2.5 text-sm font-medium transition-colors"
            >
              <FileText className="w-4 h-4" />
              Оставить заявку
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Закрыть" : "Связаться с нами"}
        aria-expanded={isOpen}
        className="relative w-16 h-16 bg-blue-900 hover:bg-blue-800 rounded-full flex items-center justify-center shadow-xl transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {!isOpen && (
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-blue-900"
            animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        {isOpen ? <X className="w-7 h-7 text-white" /> : <MessageSquare className="w-7 h-7 text-white" />}
      </motion.button>
    </div>
  );
}
