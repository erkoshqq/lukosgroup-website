"use client";

import Honeypot from "./Honeypot";
import { motion } from "framer-motion";
import { useState, useId } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, ArrowRight } from "lucide-react";

// На странице «Контакты» своя форма заявки, второй блок с формой там не нужен
export default function CTAConsultation() {
  const pathname = usePathname();
  if (pathname === "/engineering/contact") return null;
  return <CTAConsultationBlock />;
}

function CTAConsultationBlock() {
  const uid = useId();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    website: ""
  });

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "invalid">("idle");

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    // Без <form> атрибут required не работает - проверяем вручную
    const digits = formData.phone.replace(/\D/g, "");
    if (!formData.name.trim() || digits.length < 10) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch('/api/bitrix', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, division: "Lukos Engineering" })
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", phone: "", email: "", message: "", website: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="relative w-full py-24 md:py-32 px-6 overflow-hidden">
      {/* Фон - градиент в стиле остальных блоков сайта */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-900 via-blue-800 to-gray-900" />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          
          {/* Left side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-blue-300 text-sm tracking-[0.2em] uppercase mb-4">
              БЕСПЛАТНАЯ КОНСУЛЬТАЦИЯ
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Получите экспертную консультацию по вашему объекту
            </h2>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed">
              Оставьте заявку, и наш специалист свяжется с вами в течение часа в рабочее время, 
              чтобы ответить на все вопросы и рассчитать стоимость работ
            </p>

            {/* Benefits */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-400/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-blue-300"></div>
                </div>
                <p className="text-white">Ответим на все вопросы о методах обследования</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-400/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-blue-300"></div>
                </div>
                <p className="text-white">Рассчитаем стоимость и сроки работ</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-400/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-blue-300"></div>
                </div>
                <p className="text-white">Предложим оптимальное решение для вашего объекта</p>
              </div>
            </div>

            {/* Contact info */}
            <div className="mt-10 pt-10 border-t border-white/20 flex flex-wrap gap-6">
              <a href="tel:+77089537178" className="flex items-center gap-2 text-white hover:text-blue-300 transition-colors">
                <Phone className="w-5 h-5" />
                <span>+7 708 953 7178</span>
              </a>
              <a href="tel:+77752759919" className="flex items-center gap-2 text-white hover:text-blue-300 transition-colors">
                <Phone className="w-5 h-5" />
                <span>+7 775 275 9919</span>
              </a>
              <a href="tel:+77782649243" className="flex items-center gap-2 text-white hover:text-blue-300 transition-colors">
                <Phone className="w-5 h-5" />
                <span>+7 778 264 9243</span>
              </a>
              <a href="mailto:info@lukosgroup.kz" className="flex items-center gap-2 text-white hover:text-blue-300 transition-colors">
                <Mail className="w-5 h-5" />
                <span>info@lukosgroup.kz</span>
              </a>
            </div>
          </motion.div>

          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Оставьте заявку
              </h3>

              <div className="relative space-y-4">
                <Honeypot value={formData.website} onChange={handleChange} />
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor={`${uid}-name`}>
                    Ваше имя *
                  </label>
                  <input id={`${uid}-name`} autoComplete="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 placeholder-gray-400"
                    placeholder="Серик Сериков"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor={`${uid}-phone`}>
                    Телефон *
                  </label>
                  <input id={`${uid}-phone`} autoComplete="tel"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 placeholder-gray-400"
                    placeholder="+7 (700) 000-00-00"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor={`${uid}-email`}>
                    Email
                  </label>
                  <input id={`${uid}-email`} autoComplete="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 placeholder-gray-400"
                    placeholder="example@gmail.com"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor={`${uid}-message`}>
                    Сообщение
                  </label>
                  <textarea id={`${uid}-message`}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none text-gray-900 placeholder-gray-400"
                    placeholder="Опишите ваш объект или задачу..."
                  />
                </div>

                {/* Submit button */}
                <button
                  onClick={handleSubmit}
                  disabled={status === "sending"}
                  className="w-full disabled:opacity-60 bg-blue-900 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-800 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  {status === "sending" ? "Отправляем..." : "Получить консультацию"}
                  <ArrowRight className="w-5 h-5" />
                </button>

                {status === "success" && (
                  <p className="text-sm text-green-700 bg-green-50 rounded-lg px-4 py-3 mt-4">
                    Спасибо! Заявка отправлена, мы свяжемся с вами в ближайшее время.
                  </p>
                )}
                {status === "invalid" && (
                  <p className="text-sm text-amber-800 bg-amber-50 rounded-lg px-4 py-3 mt-4">
                    Укажите имя и номер телефона.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-sm text-red-700 bg-red-50 rounded-lg px-4 py-3 mt-4">
                    Не удалось отправить заявку. Позвоните нам или попробуйте ещё раз.
                  </p>
                )}

                <p className="text-xs text-gray-500 text-center mt-4">
                  Нажимая кнопку, вы соглашаетесь с{" "}
        <Link href="/privacy" className="underline hover:text-gray-700">политикой конфиденциальности</Link>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}