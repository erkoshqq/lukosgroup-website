"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projects as allProjects, SERVICE } from "../engineering/projects/projectsData";

// Четыре проекта с фото из общего списка
const SHOWCASE = ["2024-19", "2025-07", "2024-18", "2025-05"];
const projects = SHOWCASE.map((id) => allProjects.find((p) => p.id === id)!).map((p) => ({
  id: p.id,
  title: p.title,
  desc: p.description,
  date: p.year,
  // самая узкая услуга проекта: «Техническое обследование» есть почти везде
  category: p.services.find((s) => s !== SERVICE.inspection) ?? p.services[0],
  img: p.images[0],
}));

export default function ProjectsSection() {
  return (
    <section className="min-h-screen w-full bg-gradient-to-b from-gray-50 to-white py-20 px-6">
      <div className="max-w-[1600px] mx-auto">

        {/* Header */}
        <div className="mb-16">
          <p className="text-xs md:text-sm text-gray-500 tracking-[0.2em] uppercase mb-6">
            РЕАЛИЗОВАННЫЕ ПРОЕКТЫ
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight"
            >
              Опыт работы на крупных объектах
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-600 text-base md:text-lg leading-relaxed"
            >
              Собственная приборная база и современное оборудование для неразрушающего контроля строений, сварных швов и металлоконструкций
            </motion.p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-900">
                    {project.category}
                  </span>
                </div>

                {/* Date Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-blue-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-white">
                    {project.date}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 group-hover:text-blue-900 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {project.desc}
                </p>

                {/* Read More Link */}
                <Link
                  href="/engineering/projects"
                  className="inline-flex items-center gap-2 text-blue-900 font-medium text-sm lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 transition-opacity"
                >
                  Все проекты
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="/engineering/projects"
            className="inline-flex items-center gap-2 text-blue-900 font-semibold text-base hover:gap-3 transition-all"
          >
            Все проекты
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}