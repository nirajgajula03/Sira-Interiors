import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Quote } from 'lucide-react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import {
  SERVICES,
  PROJECTS,
  PROCESS_STEPS,
  TESTIMONIALS,
} from '../data/siraData';

export default function HomePage() {
  const previewServices = SERVICES.slice(0, 4);
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[580px] items-center overflow-hidden bg-[#222222] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:h-[74vh] lg:max-h-[820px] lg:py-0">
        <img
          src="/images/hero-living.jpg"
          alt="Luxury contemporary living room designed by SIRA Interiors"
          className="animate-hero-ambient absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#222222]/85 via-[#222222]/50 to-[#222222]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/65 via-transparent to-[#222222]/50" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10 lg:pt-12">
          <div className="max-w-2xl">
            <p className="font-nav animate-fade-up text-[11px] font-medium uppercase tracking-[0.28em] text-[#D8C8B5]">
              SIRA Interiors · Design &amp; Space Planning
            </p>
            <h1 className="font-serif animate-fade-up-delay-1 mt-4 text-4xl font-medium leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Designing Spaces.
              <br />
              Creating Experiences.
            </h1>
            <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-base font-light leading-relaxed text-[#F7F5F0]/90 sm:text-lg">
              Thoughtfully designed interiors that bring together elegance, functionality and
              timeless aesthetics.
            </p>

            <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="font-nav inline-flex items-center gap-2.5 bg-[#B69A70] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-white hover:text-[#222222]"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="font-nav inline-flex items-center gap-2.5 border border-white/60 bg-white/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-[#222222]"
              >
                <span>Get In Touch</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT PREVIEW */}
      <section className="bg-[#F7F5F0] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-6">
            <div className="flex flex-col gap-5">
              <div className="overflow-hidden border border-[#D8C8B5]/60 bg-white p-2.5 shadow-sm">
                <img
                  src="/images/about-studio.jpg"
                  alt="Warm contemporary dining and living interior by SIRA Interiors"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <div className="border border-[#D8C8B5]/80 bg-white px-6 py-5 shadow-sm">
                <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
                  Design Philosophy
                </p>
                <p className="mt-1.5 text-xs font-light leading-relaxed text-[#222222]/80 sm:text-sm">
                  Proportion, natural light, honest materials, and serene functionality compose the
                  quiet foundation of every SIRA interior.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B69A70]">
              About SIRA Interiors
            </p>
            <h2 className="font-serif mt-3 text-3xl font-medium leading-tight text-[#222222] sm:text-4xl lg:text-[42px]">
              Spaces That Reflect Your Lifestyle.
            </h2>
            <p className="mt-6 text-base font-light leading-relaxed text-[#222222]/80">
              At SIRA Interiors, we believe every space has a story waiting to be told. Our approach
              combines creativity, thoughtful planning and attention to detail to transform ordinary
              spaces into beautiful, functional environments.
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed text-[#222222]/70">
              Whether designing a serene private residence or a poised commercial suite, we listen
              closely to how you move, gather, and live—translating personal routines into timeless
              spatial architecture.
            </p>

            <div className="mt-8 flex items-center gap-6 border-t border-[#D8C8B5]/70 pt-7">
              <Link
                to="/about"
                className="font-nav inline-flex items-center gap-2.5 bg-[#222222] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors duration-300 hover:bg-[#B69A70] hover:text-white"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="font-nav text-xs font-medium uppercase tracking-[0.18em] text-[#222222] underline underline-offset-8 decoration-[#B69A70] transition-colors hover:text-[#B69A70]"
              >
                Our Practice
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES PREVIEW */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B69A70]">
                Our Expertise
              </p>
              <h2 className="font-serif mt-3 text-3xl font-medium leading-tight text-[#222222] sm:text-4xl">
                Thoughtful Design. Exceptional Living.
              </h2>
            </div>
            <Link
              to="/services"
              className="font-nav inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#222222] transition-colors hover:text-[#B69A70]"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4 text-[#B69A70]" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {previewServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col border border-[#D8C8B5]/50 bg-[#F7F5F0]/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#B69A70] hover:shadow-[0_18px_40px_rgba(34,34,34,0.06)]"
              >
                <div className="overflow-hidden bg-[#D8C8B5]/30">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
                      {service.code}
                    </span>
                    <h3 className="font-serif mt-2 text-xl font-medium text-[#222222]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-[#222222]/75">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#D8C8B5]/50 pt-4">
                    <Link
                      to={`/services#${service.id}`}
                      className="font-nav inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#222222] transition-colors group-hover:text-[#B69A70]"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS */}
      <section className="bg-[#F7F5F0] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B69A70]">
                Selected Portfolio
              </p>
              <h2 className="font-serif mt-3 text-3xl font-medium leading-tight text-[#222222] sm:text-4xl">
                Our Work Speaks for Itself.
              </h2>
              <p className="mt-3 text-sm font-light text-[#222222]/70">
                Demonstration concepts curated to showcase SIRA Interiors&apos; aesthetic direction
                across residential, kitchen, and commercial commissions.
              </p>
            </div>
            <Link
              to="/projects"
              className="font-nav inline-flex items-center gap-2 border border-[#222222] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#222222] transition-colors hover:bg-[#222222] hover:text-white"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <Link
                key={project.id}
                to={`/projects?project=${project.id}`}
                className="group relative overflow-hidden bg-[#222222] block"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="aspect-[4/3] sm:aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/92 via-[#222222]/30 to-transparent" />
                <div className="absolute right-0 bottom-0 left-0 p-5 sm:p-8">
                  <div className="flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D8C8B5]">
                        0{idx + 1} · {project.category}
                      </p>
                      <h3 className="font-serif mt-1.5 text-xl font-medium text-white sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-light text-[#F7F5F0]/80">{project.scope}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-[#B69A70] group-hover:bg-[#B69A70]">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AI DESIGNER PROMOTION SECTION */}
      <section className="relative overflow-hidden bg-[#222222] py-20 text-[#F7F5F0] lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 border border-[#B69A70]/50 bg-[#B69A70]/10 px-3.5 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#B69A70]" />
              <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D8C8B5]">
                Interactive AI Studio
              </span>
            </div>

            <h2 className="font-serif mt-5 text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-[42px]">
              Your Dream Space, Visualised by AI.
            </h2>

            <p className="mt-5 text-base font-light leading-relaxed text-[#D8C8B5]/90">
              Have an interior design inspiration in mind? Upload your favourite reference image,
              choose your preferred style and let AI help you visualise a space that reflects your
              personality.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4 border-y border-white/10 py-5">
              <div>
                <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B69A70]">
                  01 · Reference Input
                </p>
                <p className="mt-1 text-xs font-light text-[#F7F5F0]/75">
                  Upload any room photo or select an architectural base space.
                </p>
              </div>
              <div>
                <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B69A70]">
                  02 · Style &amp; Materiality
                </p>
                <p className="mt-1 text-xs font-light text-[#F7F5F0]/75">
                  Preview Quiet Luxury, Japandi, Parisian, or Minimalist palettes.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/ai-interior-designer"
                className="font-nav inline-flex items-center gap-3 bg-[#B69A70] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-[#222222]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Try AI Interior Designer</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-white/15 bg-white/5 p-3 shadow-2xl">
              <BeforeAfterSlider
                beforeImage="/images/ai-before-living.jpg"
                afterImage="/images/ai-after-living-luxury.jpg"
                beforeLabel="Reference Room"
                afterLabel="SIRA AI · Quiet Luxury"
                aspectClass="aspect-[16/11]"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-[#D8C8B5]/80">
                <span>Interactive Before &amp; After Preview — drag slider to inspect</span>
                <span className="font-nav text-[10px] uppercase tracking-[0.2em] text-[#B69A70]">
                  AI Concept Engine
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DESIGN PROCESS PREVIEW */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B69A70]">
              Studio Methodology
            </p>
            <h2 className="font-serif mt-3 text-3xl font-medium text-[#222222] sm:text-4xl">
              From Vision to Reality.
            </h2>
            <p className="mt-3 text-sm font-light leading-relaxed text-[#222222]/70">
              A transparent, five-stage studio workflow ensuring clarity from the first sketch to
              final handover.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="group flex flex-col border border-[#D8C8B5]/60 bg-[#F7F5F0]/55 p-6 transition-colors duration-300 hover:border-[#B69A70] hover:bg-[#F7F5F0]"
              >
                <span className="font-serif text-3xl font-medium text-[#B69A70]">
                  {item.step}
                </span>
                <div className="my-4 h-[1px] w-10 bg-[#D8C8B5] transition-all duration-300 group-hover:w-16 group-hover:bg-[#B69A70]" />
                <h3 className="font-serif text-lg font-medium text-[#222222]">{item.title}</h3>
                <p className="mt-3 text-xs font-light leading-relaxed text-[#222222]/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIAL PREVIEW */}
      <section className="border-t border-[#D8C8B5]/50 bg-[#F7F5F0] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B69A70]">
                Client Perspectives
              </p>
              <h2 className="font-serif mt-3 text-3xl font-medium text-[#222222] sm:text-4xl">
                What Our Clients Say.
              </h2>
            </div>
            <p className="font-nav text-[10px] uppercase tracking-[0.18em] text-[#222222]/55">
              Demonstration Testimonials · Ready for Verified Reviews
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between border border-[#D8C8B5]/70 bg-white p-8 shadow-[0_10px_30px_rgba(34,34,34,0.03)]"
              >
                <div>
                  <Quote className="h-7 w-7 text-[#B69A70]/60" />
                  <p className="mt-5 text-sm font-light leading-relaxed text-[#222222]/85">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-7 border-t border-[#D8C8B5]/50 pt-5">
                  <p className="font-serif text-base font-medium text-[#222222]">
                    {item.clientName}
                  </p>
                  <p className="mt-0.5 text-xs font-light text-[#222222]/65">
                    {item.projectLabel}
                  </p>
                  <span className="font-nav mt-2 inline-block bg-[#F7F5F0] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-[#B69A70]">
                    {item.demoTag}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT CTA */}
      <section className="relative overflow-hidden bg-[#222222] py-20 text-center text-white lg:py-24">
        <img
          src="/images/service-residential.jpg"
          alt="SIRA Interiors serene luxury bedroom"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B69A70]">
            Begin Your Journey
          </p>
          <h2 className="font-serif mt-3 text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
            Let&apos;s Create Something Beautiful Together.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed text-[#D8C8B5]">
            Have a space in mind? Tell us about your vision and let&apos;s explore how we can bring
            it to life.
          </p>
          <div className="mt-9">
            <Link
              to="/contact"
              className="font-nav inline-flex items-center gap-2.5 bg-[#B69A70] px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-white hover:text-[#222222]"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
