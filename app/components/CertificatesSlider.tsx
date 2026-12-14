"use client";

import { motion } from "framer-motion";
import { useCallback, useState } from "react";
import Image from "next/image";
import { X, ZoomIn, ChevronLeft, ChevronRight, FileText } from "lucide-react";
import useScrollLock from "./useScrollLock";
import { permitDocuments, PERMIT_HOLDER, type PermitDocument } from "./permitDocuments";

// Блок «Лицензии и аккредитации»: карточки с реквизитами и просмотр сканов.
export default function CertificatesSlider() {
  const [open, setOpen] = useState<{ doc: PermitDocument; page: number } | null>(null);
  const close = useCallback(() => setOpen(null), []);
  useScrollLock(Boolean(open), close);

  return (
    <>
      <section className="w-full bg-white py-20 px-6 border-t border-gray-200">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="text-xs md:text-sm text-gray-500 tracking-[0.2em] uppercase mb-4">
              Разрешительная документация
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-3">
              Лицензии и аккредитации
            </h2>
            <p className="text-gray-600">Документы выданы {PERMIT_HOLDER}.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {permitDocuments.map((doc, index) => {
              const hasScan = doc.images.length > 0;
              const Card = hasScan ? "button" : "div";
              return (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card
                    {...(hasScan ? { onClick: () => setOpen({ doc, page: 0 }), type: "button" as const } : {})}
                    className={`group w-full h-full text-left flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50 transition-all ${hasScan ? "hover:border-blue-900 hover:shadow-lg cursor-pointer" : ""}`}
                  >
                    {/* Превью скана */}
                    <div className="relative w-24 sm:w-28 shrink-0 aspect-[1/1.414] rounded-md overflow-hidden bg-white border border-gray-200">
                      {hasScan ? (
                        <>
                          <Image
                            src={doc.images[0]}
                            alt={`${doc.kind}: ${doc.title}, № ${doc.number}`}
                            fill
                            sizes="112px"
                            className="object-cover object-top"
                          />
                          <span className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/40 transition-colors flex items-center justify-center">
                            <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                          </span>
                        </>
                      ) : (
                        <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-gray-400 text-[11px] text-center px-2">
                          <FileText className="w-6 h-6" />
                          Скан скоро
                        </span>
                      )}
                    </div>

                    {/* Реквизиты */}
                    <div className="min-w-0 flex flex-col">
                      <span className="self-start text-[11px] uppercase tracking-wider font-semibold text-blue-900 bg-blue-100 rounded px-2 py-0.5 mb-2">
                        {doc.kind}
                      </span>
                      <h3 className="font-semibold text-gray-900 leading-snug mb-1">{doc.title}</h3>
                      <p className="text-sm text-gray-600 leading-snug mb-3 line-clamp-3">{doc.scope}</p>
                      <dl className="mt-auto text-xs text-gray-500 space-y-0.5">
                        <div><dt className="inline">№ </dt><dd className="inline font-medium text-gray-700 break-all">{doc.number}</dd></div>
                        <div>
                          <dt className="inline">от </dt><dd className="inline">{doc.issued}</dd>
                          {doc.validUntil && (<><dt className="inline">, действует до </dt><dd className="inline font-medium text-gray-700">{doc.validUntil}</dd></>)}
                        </div>
                        {doc.issuer && <div><dt className="sr-only">Выдан</dt><dd>{doc.issuer}</dd></div>}
                      </dl>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Просмотр скана */}
      {open && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={`${open.doc.kind}: ${open.doc.title}`}
        >
          <button
            aria-label="Закрыть"
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors z-10"
            onClick={close}
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <div className="relative w-full max-w-[900px] flex-1 max-h-[82vh]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={open.doc.images[open.page]}
              alt={`${open.doc.kind}: ${open.doc.title}, № ${open.doc.number}, страница ${open.page + 1}`}
              fill
              sizes="(min-width: 900px) 900px, 100vw"
              className="object-contain"
            />
          </div>

          <div className="mt-4 flex items-center gap-4 text-white text-sm" onClick={(e) => e.stopPropagation()}>
            {open.doc.images.length > 1 && (
              <button
                aria-label="Предыдущая страница"
                disabled={open.page === 0}
                onClick={() => setOpen({ ...open, page: open.page - 1 })}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            <span className="text-center">
              {open.doc.kind} № {open.doc.number}
              {open.doc.images.length > 1 && ` · стр. ${open.page + 1} из ${open.doc.images.length}`}
            </span>
            {open.doc.images.length > 1 && (
              <button
                aria-label="Следующая страница"
                disabled={open.page === open.doc.images.length - 1}
                onClick={() => setOpen({ ...open, page: open.page + 1 })}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
