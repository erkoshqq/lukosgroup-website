"use client";

import { motion } from "framer-motion";
import { useCallback, useState } from "react";
import useScrollLock from "../../components/useScrollLock";
import { Calendar, MapPin, ListChecks, FileText, Search, Microscope, Calculator, Layers, X, ImageOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import KazakhstanMap from "./KazakhstanMap";
import { projects, SERVICE, PROJECT_ORDER, type Project } from "./projectsData";

const categories = [
  { id: "all", name: "Все проекты", icon: FileText },
  { id: "inspection", name: SERVICE.inspection, icon: FileText },
  { id: "ndt", name: SERVICE.ndt, icon: Search },
  { id: "lab", name: SERVICE.lab, icon: Microscope },
  { id: "geodetic", name: SERVICE.geodetic, icon: MapPin },
  { id: "calculation", name: SERVICE.calculation, icon: Calculator },
  { id: "geological", name: SERVICE.geological, icon: Layers },
].filter((cat) => cat.id === "all" || projects.some((p) => p.services.includes(cat.name)));

// Порядок задан в PROJECT_ORDER; проекты, которых там нет, идут в конце
const rank = (id: string) => {
  const i = PROJECT_ORDER.indexOf(id);
  return i === -1 ? PROJECT_ORDER.length : i;
};
const sortedProjects = [...projects].sort((a, b) => rank(a.id) - rank(b.id));

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const closeProject = useCallback(() => setSelectedProject(null), []);
  useScrollLock(Boolean(selectedProject), closeProject);
  const gallery = selectedProject?.images ?? [];
  const categoryName = categories.find((c) => c.id === selectedCategory)?.name;

  const query = searchQuery.trim().toLowerCase();
  const filteredProjects = sortedProjects.filter((project) => {
    const matchesCategory = selectedCategory === "all" || project.services.includes(categoryName ?? "");
    const matchesSearch =
      !query ||
      [project.title, project.description, project.year, ...project.services, ...project.works]
        .some((text) => text.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] w-full bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900 flex items-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="relative z-10 max-w-[1600px] mx-auto px-6 py-24 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-blue-300 text-sm tracking-[0.2em] uppercase mb-6">
              НАШИ ПРОЕКТЫ
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight max-w-[1100px]">
              Реализованные проекты
            </h1>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl leading-relaxed">
              Более 3500 успешно завершённых проектов по всему Казахстану - 
              от жилых комплексов до крупных промышленных объектов
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-[1100px]">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <p className="text-3xl font-bold text-white mb-2">3500+</p>
                <p className="text-sm text-gray-300">завершённых проектов</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <p className="text-3xl font-bold text-white mb-2">12.3М</p>
                <p className="text-sm text-gray-300">м² обследовано</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <p className="text-3xl font-bold text-white mb-2">7</p>
                <p className="text-sm text-gray-300">лет опыта</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <p className="text-3xl font-bold text-white mb-2">100%</p>
                <p className="text-sm text-gray-300">выполненных работ</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <KazakhstanMap/>
      {/* Filters and Search */}
      <section className="w-full bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-6 py-6">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-md">
              <input
                type="text"
                placeholder="Поиск по проектам..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-blue-900 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Results Count */}
          <p className="text-sm text-gray-500 mt-4">
            Найдено проектов: <span className="font-semibold text-gray-900">{filteredProjects.length}</span>
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="w-full bg-gray-50 py-16 px-6">
        <div className="max-w-[1600px] mx-auto">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">Проекты не найдены. Попробуйте изменить фильтры.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => {
                    setSelectedProject(project);
                    setActiveImage(project.images[0] ?? null);
                  }}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {project.images[0] ? (
                      <Image
                        src={project.images[0]}
                        alt={project.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <NoPhoto />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    
                    {/* Services Tags */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      {project.services.slice(0, 2).map((service, i) => (
                        <span key={i} className="bg-blue-900/90 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
                          {service}
                        </span>
                      ))}
                      {project.services.length > 2 && (
                        <span className="bg-blue-900/90 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
                          +{project.services.length - 2}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-900 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{project.year}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <ListChecks className="w-4 h-4" />
                        <span>{worksLabel(project.works.length)}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-3 md:p-6 overscroll-contain"
          onClick={closeProject}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className={`relative bg-white rounded-2xl w-full max-h-[92vh] overflow-y-auto overscroll-contain grid ${gallery.length ? "max-w-[1200px] lg:grid-cols-[1.15fr_1fr]" : "max-w-[640px]"}`}
          >
            <button
              onClick={closeProject}
              aria-label="Закрыть"
              className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg z-20"
            >
              <X className="w-5 h-5 text-gray-700" />
            </button>

            {/* Фото: без обрезки по высоте - пропорции фото 4:3 сохраняются. Нет фото - блок не показываем */}
            {gallery.length > 0 && (
            <div className="bg-gray-100 lg:rounded-l-2xl rounded-t-2xl lg:rounded-tr-none overflow-hidden">
              <div className="relative aspect-[4/3]">
                {activeImage ? (
                  <Image
                    src={activeImage}
                    alt={selectedProject.title}
                    fill
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="object-contain"
                  />
                ) : (
                  <NoPhoto />
                )}
              </div>
              {gallery.length > 1 && (
                <div className="flex gap-2 p-3 overflow-x-auto">
                  {gallery.map((img, i) => (
                    <button
                      key={img}
                      onClick={() => setActiveImage(img)}
                      aria-label={`Фото ${i + 1}`}
                      className={`relative w-20 h-14 shrink-0 rounded-md overflow-hidden ring-2 transition ${activeImage === img ? "ring-blue-700" : "ring-transparent opacity-70 hover:opacity-100"}`}
                    >
                      <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            )}

            {/* Описание */}
            <div className="p-6 md:p-8 flex flex-col">
              <div className="flex flex-wrap gap-2 mb-4 pr-10">
                {selectedProject.services.map((service) => (
                  <span key={service} className="bg-blue-50 text-blue-900 px-3 py-1 rounded-full text-xs font-medium">
                    {service}
                  </span>
                ))}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                {selectedProject.title}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">{selectedProject.description}</p>

              <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-blue-900" />
                Выполненные работы · {selectedProject.year}
              </h3>
              <ul className="space-y-2 mb-8">
                {selectedProject.works.map((work) => (
                  <li key={work} className="flex gap-2 text-sm text-gray-700 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-700 shrink-0" />
                    {work}
                  </li>
                ))}
              </ul>

              <Link
                href="/engineering/contact"
                className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium"
              >
                Обсудить похожий объект
              </Link>
            </div>
          </motion.div>
        </div>
      )}

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}

// Заглушка, пока у проекта нет фото
function NoPhoto() {
  return (
    <div className="absolute inset-0 bg-linear-to-br from-blue-900 via-blue-800 to-gray-900 flex flex-col items-center justify-center text-blue-200/70 gap-2">
      <ImageOff className="w-8 h-8" />
      <span className="text-sm">Фото готовится</span>
    </div>
  );
}

// 1 вид работ, 2 вида, 5 видов
function worksLabel(n: number) {
  const d = n % 10, h = n % 100;
  const word = d === 1 && h !== 11 ? "вид" : d >= 2 && d <= 4 && (h < 12 || h > 14) ? "вида" : "видов";
  return `${n} ${word} работ`;
}
