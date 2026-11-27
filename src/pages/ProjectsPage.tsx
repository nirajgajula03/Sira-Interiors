import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, MapPin, Sparkles, X } from 'lucide-react';
import PageHero from '../components/PageHero';
import { PROJECTS, type ProjectItem } from '../data/siraData';

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'Residential',
  'Commercial',
  'Modular Kitchens',
  'Renovation',
];

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectItem['category']>('All');

  const projectIdParam = searchParams.get('project');
  const selectedProject = projectIdParam
    ? PROJECTS.find((p) => p.id === projectIdParam) ?? null
    : null;

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const openModal = (project: ProjectItem) => {
    setSearchParams({ project: project.id });
  };

  const closeModal = () => {
    setSearchParams({});
  };

  return (
    <div>
      <PageHero
        eyebrow="Curated Portfolio"
        title="Spaces Crafted With Intention."
        subtitle="Explore our demonstration interior concepts across residential sanctuaries, bespoke modular kitchens, turnkey renovations, and executive workplaces."
        breadcrumbCurrent="Projects"
        backgroundImage="/images/project-apartment.jpg"
      />

      {/* Filter Bar & Portfolio Grid */}
      <section className="bg-[#F7F5F0] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D8C8B5]/70 pb-8 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`font-nav whitespace-nowrap px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    activeCategory === category
                      ? 'bg-[#222222] text-[#F7F5F0]'
                      : 'border border-[#D8C8B5] bg-white text-[#222222]/80 hover:border-[#B69A70] hover:text-[#222222]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <p className="font-nav shrink-0 text-[10px] uppercase tracking-[0.16em] text-[#222222]/55">
              Demonstration Showcase Concepts
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                onClick={() => openModal(project)}
                className="group flex cursor-pointer flex-col border border-[#D8C8B5]/60 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B69A70] hover:shadow-[0_18px_40px_rgba(34,34,34,0.07)]"
              >
                <div className="relative overflow-hidden bg-[#222222]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="font-nav absolute top-4 left-4 bg-[#222222]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D8C8B5] backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-light text-[#222222]/60">
                      <MapPin className="h-3.5 w-3.5 text-[#B69A70]" />
                      <span>{project.location}</span>
                    </p>
                    <h2 className="font-serif mt-2 text-2xl font-medium text-[#222222]">
                      {project.title}
                    </h2>
                    <p className="mt-3 text-sm font-light leading-relaxed text-[#222222]/75">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#D8C8B5]/50 pt-4">
                    <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222] transition-colors group-hover:text-[#B69A70]">
                      View Project Details
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#B69A70] transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#222222]/80 p-4 backdrop-blur-sm"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#D8C8B5]/50 bg-[#F7F5F0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center bg-[#222222]/80 text-white transition-colors hover:bg-[#B69A70] cursor-pointer"
              aria-label="Close project details"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="aspect-[16/9] w-full object-cover"
            />

            <div className="p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-nav bg-[#222222] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D8C8B5]">
                  {selectedProject.category}
                </span>
                <span className="text-xs font-light text-[#222222]/70">
                  {selectedProject.location}
                </span>
              </div>

              <h2
                id="project-modal-title"
                className="font-serif mt-4 text-3xl font-medium text-[#222222]"
              >
                {selectedProject.title}
              </h2>
              <p className="font-nav mt-1 text-xs font-medium uppercase tracking-[0.16em] text-[#B69A70]">
                {selectedProject.scope}
              </p>

              <p className="mt-5 text-sm font-light leading-relaxed text-[#222222]/85 sm:text-base">
                {selectedProject.summary}
              </p>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#222222]/75">
                {selectedProject.designNotes}
              </p>

              <div className="mt-7 border-t border-[#D8C8B5]/60 pt-6">
                <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.22em] text-[#222222]">
                  Key Material Palette
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.materials.map((mat) => (
                    <span
                      key={mat}
                      className="border border-[#D8C8B5] bg-white px-3.5 py-1.5 text-xs font-light text-[#222222]"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4 border-t border-[#D8C8B5]/60 pt-6">
                <Link
                  to={`/contact?service=${encodeURIComponent(selectedProject.title)}`}
                  onClick={closeModal}
                  className="font-nav inline-flex items-center gap-2 bg-[#222222] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#B69A70] hover:text-white"
                >
                  <span>Enquire About a Similar Space</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/ai-interior-designer"
                  onClick={closeModal}
                  className="font-nav inline-flex items-center gap-2 border border-[#B69A70] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#B69A70] transition-colors hover:bg-[#B69A70] hover:text-white"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Visualise This Style With AI</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
