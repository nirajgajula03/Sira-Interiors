import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import { SERVICES, STUDIO_CONTACT } from '../data/siraData';

interface FooterProps {
  onOpenConsultation: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenConsultation }: FooterProps) {
  return (
    <footer className="border-t border-[#D8C8B5]/40 bg-[#222222] text-[#F7F5F0]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl font-semibold tracking-[0.18em] text-white">
                SIRA <span className="font-normal text-[#B69A70]">INTERIORS</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-[#D8C8B5]/85">
              A contemporary interior design and space planning studio crafting warm, functional,
              and timeless residences and commercial environments.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="font-nav inline-flex items-center gap-2 border border-[#B69A70] bg-[#B69A70] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-transparent hover:text-[#D8C8B5] cursor-pointer"
              >
                <span>Get a Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <Link
                to="/ai-interior-designer"
                className="font-nav inline-flex items-center gap-1.5 border border-white/20 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#D8C8B5] transition-colors hover:border-[#B69A70] hover:text-white"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#B69A70]" />
                <span>AI Visualiser</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm font-light text-[#F7F5F0]/80">
              <li>
                <Link to="/" className="transition-colors hover:text-[#D8C8B5]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#D8C8B5]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#D8C8B5]">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="transition-colors hover:text-[#D8C8B5]">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/ai-interior-designer" className="transition-colors hover:text-[#D8C8B5]">
                  AI Interior Designer
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#D8C8B5]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
              Our Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm font-light text-[#F7F5F0]/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="transition-colors hover:text-[#D8C8B5]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch */}
          <div className="lg:col-span-3">
            <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
              Get in Touch
            </h3>
            <div className="mt-5 space-y-4 text-sm font-light text-[#F7F5F0]/80">
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="flex items-start gap-3 transition-colors hover:text-white"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                <span>{STUDIO_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={STUDIO_CONTACT.emailHref}
                className="flex items-start gap-3 transition-colors hover:text-white"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                <span className="break-all">{STUDIO_CONTACT.email}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                <span className="leading-relaxed">{STUDIO_CONTACT.address}</span>
              </div>
              <p className="pt-1 text-xs text-[#D8C8B5]/65">{STUDIO_CONTACT.hours}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs font-light text-[#D8C8B5]/65 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} SIRA Interiors. All Rights Reserved. Demonstration
            Showcase Website.
          </p>
          <p className="font-nav text-[10px] uppercase tracking-[0.18em] text-[#B69A70]">
            Luxury Interior Design &amp; AI Space Visualisation
          </p>
        </div>
      </div>
    </footer>
  );
}
