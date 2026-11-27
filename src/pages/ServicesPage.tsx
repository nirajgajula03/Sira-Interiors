import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero';
import { SERVICES } from '../data/siraData';

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Studio Capabilities"
        title="Design Solutions for Every Space."
        subtitle="From private residences and bespoke modular kitchens to commercial interiors and end-to-end turnkey execution."
        breadcrumbCurrent="Services"
        backgroundImage="/images/service-residential.jpg"
      />

      {/* Five Service Sections */}
      <section className="bg-[#F7F5F0] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-6 lg:space-y-24 lg:px-10">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 0;
            const letter = String.fromCharCode(65 + index); // A, B, C, D, E

            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28 grid grid-cols-1 items-center gap-10 border border-[#D8C8B5]/60 bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12"
              >
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="overflow-hidden bg-[#D8C8B5]/30">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-nav bg-[#F7F5F0] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
                      {letter} · Service {service.code}
                    </span>
                    <span className="font-nav text-[10px] uppercase tracking-[0.18em] text-[#222222]/55">
                      {service.idealFor}
                    </span>
                  </div>

                  <h2 className="font-serif mt-4 text-3xl font-medium text-[#222222] sm:text-[34px]">
                    {service.title}
                  </h2>

                  <p className="mt-4 text-sm font-light leading-relaxed text-[#222222]/80 sm:text-base">
                    {service.fullDescription}
                  </p>

                  <div className="mt-6 border-t border-[#D8C8B5]/60 pt-6">
                    <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.22em] text-[#222222]">
                      Key Scope &amp; Deliverables
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs font-light leading-relaxed text-[#222222]/80"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B69A70]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="font-nav inline-flex items-center gap-2 bg-[#222222] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#B69A70] hover:text-white"
                    >
                      <span>Discuss This Service</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    {service.id === 'space-planning-visualisation' && (
                      <Link
                        to="/ai-interior-designer"
                        className="font-nav inline-flex items-center gap-2 border border-[#B69A70] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B69A70] transition-colors hover:bg-[#B69A70] hover:text-white"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Launch AI Visualiser</span>
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#222222] py-16 text-center text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B69A70]">
            Tailored Scope
          </p>
          <h2 className="font-serif mt-3 text-3xl font-medium sm:text-4xl">
            Not Sure Which Package Fits Your Space?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-relaxed text-[#D8C8B5]">
            Tell us about your property and goals, and we will recommend a clear design and
            execution roadmap.
          </p>
          <div className="mt-8">
            <Link
              to="/contact"
              className="font-nav inline-flex items-center gap-2.5 bg-[#B69A70] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-[#222222]"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
