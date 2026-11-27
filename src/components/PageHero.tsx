import { Link } from 'react-router-dom';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbCurrent: string;
  backgroundImage?: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbCurrent,
  backgroundImage = '/images/about-studio.jpg',
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[380px] md:min-h-[420px] items-end overflow-hidden bg-[#222222] pt-32 pb-14 md:pt-36 md:pb-16">
      <img
        src={backgroundImage}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/90 via-[#222222]/60 to-[#222222]/65" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="animate-fade-up flex flex-col gap-3">
          <div className="font-nav flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#D8C8B5]">
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span className="text-[#B69A70]">/</span>
            <span className="text-white">{breadcrumbCurrent}</span>
          </div>

          <p className="font-nav mt-2 text-xs font-medium uppercase tracking-[0.25em] text-[#B69A70]">
            {eyebrow}
          </p>

          <h1 className="font-serif max-w-3xl text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            {title}
          </h1>

          {subtitle && (
            <p className="max-w-2xl text-sm font-light leading-relaxed text-[#F7F5F0]/85 md:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
