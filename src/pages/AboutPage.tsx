import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, Layers, ShieldCheck } from 'lucide-react';
import PageHero from '../components/PageHero';

const ADVANTAGES = [
  {
    icon: Compass,
    title: 'Personalised Design Approach',
    description:
      'Every project begins without templates. We shape spatial layouts, furniture proportions, and finishes around your daily rituals and personal taste.',
  },
  {
    icon: Eye,
    title: 'Attention to Every Detail',
    description:
      'From shadow-gap wall reveals and stone vein continuity to hardware alignment, we obsess over the subtle details that make an interior feel calm and enduring.',
  },
  {
    icon: Layers,
    title: 'Functionality Meets Aesthetics',
    description:
      'Beauty means very little without ease of living. Storage ergonomics, lighting warmth, and intuitive circulation are built into every visual concept.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality-Focused Execution',
    description:
      'We bridge studio imagination and site reality through structured technical drawings, vetted material specifications, and attentive quality oversight.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About SIRA Interiors"
        title="Creating Spaces That Inspire."
        subtitle="A contemporary interior design and space planning studio dedicated to calm proportion, honest materials, and enduring comfort."
        breadcrumbCurrent="About Us"
        backgroundImage="/images/about-studio.jpg"
      />

      {/* Company Introduction & Our Story */}
      <section className="bg-[#F7F5F0] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B69A70]">
                Company Introduction
              </p>
              <h2 className="font-serif mt-3 text-2xl font-medium leading-snug text-[#222222] sm:text-3xl lg:text-4xl">
                At SIRA Interiors, we transform spaces through thoughtful design, creativity and
                attention to detail.
              </h2>
            </div>

            <div className="border-l-2 border-[#B69A70] pl-5 sm:pl-6">
              <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#222222]">
                Our Story
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#222222]/80 sm:text-base">
                Founded as a dedicated interior design and space planning studio, SIRA Interiors was
                imagined around a straightforward conviction: luxury is not excess—it is clarity,
                warmth, and spaces that feel unmistakably yours.
              </p>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#222222]/70">
                <em>
                  (Studio Profile Placeholder: This narrative section can be tailored with the
                  founders&apos; background, studio journey, and team introduction upon client
                  approval.)
                </em>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-col gap-5">
              <div className="overflow-hidden border border-[#D8C8B5]/60 bg-white p-2.5 shadow-sm sm:p-3">
                <img
                  src="/images/service-planning.jpg"
                  alt="SIRA Interiors studio material moodboard and architectural plans"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-4 border border-[#D8C8B5]/60 bg-white px-6 py-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
                    Studio Consultation
                  </p>
                  <p className="mt-1 text-xs font-light text-[#222222]/75">
                    Ready to discuss your floor plan or interior brief?
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="font-nav inline-flex shrink-0 items-center justify-center gap-2 bg-[#222222] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F7F5F0] transition-colors hover:bg-[#B69A70] hover:text-white"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Design Philosophy & Our Approach */}
      <section className="bg-white py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-between border border-[#D8C8B5]/60 bg-[#F7F5F0]/60 p-7 sm:p-10">
              <div>
                <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B69A70]">
                  01 · Core Ethos
                </p>
                <h2 className="font-serif mt-3 text-2xl font-medium text-[#222222] sm:text-3xl">
                  Our Design Philosophy
                </h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#222222]/80 sm:text-base">
                  A truly successful interior balances four essential pillars: functionality,
                  aesthetics, everyday comfort, and personalised character. Rather than imposing a
                  passing trend, we curate enduring natural textures—stone, timber, woven textiles,
                  and warm light—that age with grace.
                </p>
                <ul className="mt-6 space-y-3 text-sm font-light text-[#222222]/80">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B69A70]" />
                    <span>Functionality calibrated to daily routines and spatial ease</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B69A70]" />
                    <span>Timeless aesthetics rooted in proportion and honest materials</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B69A70]" />
                    <span>Tactile comfort through acoustic softness and layered lighting</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B69A70]" />
                    <span>Personalised environments tailored to each client&apos;s identity</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-[#D8C8B5]/60 bg-[#F7F5F0]/60 p-7 sm:p-10">
              <div>
                <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B69A70]">
                  02 · Studio Practice
                </p>
                <h2 className="font-serif mt-3 text-2xl font-medium text-[#222222] sm:text-3xl">
                  Our Approach
                </h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#222222]/80 sm:text-base">
                  Every commission begins by listening carefully. We study natural daylight angles,
                  architectural constraints, storage needs, and aspirational references before
                  translating ideas into clear spatial plans and visualisations.
                </p>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#222222]/80 sm:text-base">
                  By pairing traditional material moodboards with modern 3D and AI-assisted design
                  visualisation, clients experience how colours, joinery, and furniture interact
                  before execution begins—making every decision collaborative and confident.
                </p>
              </div>
              <div className="mt-8 border-t border-[#D8C8B5]/60 pt-6">
                <Link
                  to="/ai-interior-designer"
                  className="font-nav inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#222222] underline underline-offset-8 decoration-[#B69A70] transition-colors hover:text-[#B69A70]"
                >
                  <span>Experience Our AI Visualiser</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose SIRA Interiors */}
      <section className="border-t border-[#D8C8B5]/50 bg-[#F7F5F0] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B69A70]">
              The SIRA Standard
            </p>
            <h2 className="font-serif mt-3 text-3xl font-medium text-[#222222] sm:text-4xl">
              Why Choose SIRA Interiors
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="flex flex-col border border-[#D8C8B5]/70 bg-white p-7 transition-all duration-300 hover:border-[#B69A70] hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F7F5F0] text-[#B69A70]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif mt-5 text-xl font-medium text-[#222222]">
                    {adv.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#222222]/75">
                    {adv.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#222222] py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B69A70]">
            Start a Conversation
          </p>
          <h2 className="font-serif mt-3 text-3xl font-medium sm:text-4xl">
            Let&apos;s Design Your Dream Space.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-relaxed text-[#D8C8B5]">
            Share your floor plan, inspiration images, or project timeline with our studio team.
          </p>
          <div className="mt-8">
            <Link
              to="/contact"
              className="font-nav inline-flex items-center gap-2.5 bg-[#B69A70] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-[#222222]"
            >
              <span>Get In Touch</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
