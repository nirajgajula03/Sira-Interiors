import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send } from 'lucide-react';
import PageHero from '../components/PageHero';
import { SERVICES, STUDIO_CONTACT } from '../data/siraData';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');
  const briefParam = searchParams.get('brief');
  const matchedService = serviceParam
    ? SERVICES.find((s) => s.title.toLowerCase().includes(serviceParam.toLowerCase()))
    : undefined;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(() => matchedService?.title || 'Residential Interiors');
  const [propertySize, setPropertySize] = useState('');
  const [timeline, setTimeline] = useState('Within 1–3 Months');
  const [message, setMessage] = useState(
    () => briefParam || (serviceParam && !matchedService ? `Enquiry regarding: ${serviceParam}` : '')
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="Contact SIRA Interiors"
        title="Contact Us"
        subtitle="Every great space begins with an honest conversation. Share your vision and let's explore how we can bring it to life."
        breadcrumbCurrent="Contact Us"
        backgroundImage="/images/service-commercial.jpg"
      />

      <section className="bg-[#F7F5F0] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* LEFT COLUMN: Get in touch with us (Inspired by reference structure, elevated luxury style) */}
            <div className="lg:col-span-5">
              <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B69A70]">
                Get in Touch With Us
              </p>
              <h2 className="font-serif mt-3 text-3xl font-medium leading-tight text-[#222222] sm:text-4xl">
                Let&apos;s Discuss Your Upcoming Space.
              </h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#222222]/75">
                Whether you are planning a new residence, a modular kitchen, a renovation, or a
                commercial studio, we welcome enquiries at every stage of planning.
              </p>

              {/* Contact Detail Cards */}
              <div className="mt-8 space-y-4">
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="flex items-start gap-4 border border-[#D8C8B5]/70 bg-white p-5 transition-colors hover:border-[#B69A70]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F7F5F0] text-[#B69A70]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B69A70]">
                      Have Any Question?
                    </p>
                    <p className="font-serif mt-1 text-lg font-medium text-[#222222]">
                      {STUDIO_CONTACT.phoneDisplay}
                    </p>
                    <p className="mt-0.5 text-xs font-light text-[#222222]/60">
                      Placeholder phone number for client demonstration
                    </p>
                  </div>
                </a>

                <a
                  href={STUDIO_CONTACT.emailHref}
                  className="flex items-start gap-4 border border-[#D8C8B5]/70 bg-white p-5 transition-colors hover:border-[#B69A70]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F7F5F0] text-[#B69A70]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B69A70]">
                      Write Email
                    </p>
                    <p className="font-serif mt-1 text-lg font-medium text-[#222222] break-all">
                      {STUDIO_CONTACT.email}
                    </p>
                    <p className="mt-0.5 text-xs font-light text-[#222222]/60">
                      Share floor plans or reference moodboards directly
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 border border-[#D8C8B5]/70 bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F7F5F0] text-[#B69A70]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B69A70]">
                      Visit Studio
                    </p>
                    <p className="mt-1 text-sm font-normal leading-relaxed text-[#222222]">
                      {STUDIO_CONTACT.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border border-[#D8C8B5]/70 bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F7F5F0] text-[#B69A70]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B69A70]">
                      Consultation Hours
                    </p>
                    <p className="mt-1 text-sm font-normal text-[#222222]">
                      {STUDIO_CONTACT.hours}
                    </p>
                    <p className="mt-1 text-[11px] font-light text-[#222222]/60">
                      {STUDIO_CONTACT.demoNotice}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Feel free to write — Form */}
            <div className="lg:col-span-7">
              <div className="border border-[#D8C8B5]/70 bg-white p-7 shadow-[0_14px_40px_rgba(34,34,34,0.04)] sm:p-10">
                {!submitted ? (
                  <>
                    <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B69A70]">
                      Feel Free to Write
                    </p>
                    <h3 className="font-serif mt-2 text-2xl font-medium text-[#222222] sm:text-3xl">
                      Book a Design Consultation
                    </h3>
                    <p className="mt-2 text-sm font-light text-[#222222]/70">
                      Tell us about your space, timeline, and design aspirations.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/80">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                            className="w-full border border-[#D8C8B5] bg-[#F7F5F0]/40 px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70] focus:bg-white"
                          />
                        </div>

                        <div>
                          <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/80">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98XXX XXXXX"
                            className="w-full border border-[#D8C8B5] bg-[#F7F5F0]/40 px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/80">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full border border-[#D8C8B5] bg-[#F7F5F0]/40 px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70] focus:bg-white"
                          />
                        </div>

                        <div>
                          <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/80">
                            Service Required
                          </label>
                          <select
                            value={projectType}
                            onChange={(e) => setProjectType(e.target.value)}
                            className="w-full border border-[#D8C8B5] bg-[#F7F5F0]/40 px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70] focus:bg-white"
                          >
                            {SERVICES.map((s) => (
                              <option key={s.id} value={s.title}>
                                {s.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/80">
                            Property Area / Location (Optional)
                          </label>
                          <input
                            type="text"
                            value={propertySize}
                            onChange={(e) => setPropertySize(e.target.value)}
                            placeholder="E.g. 2,200 sq. ft. · Mumbai"
                            className="w-full border border-[#D8C8B5] bg-[#F7F5F0]/40 px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70] focus:bg-white"
                          />
                        </div>

                        <div>
                          <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/80">
                            Target Timeline
                          </label>
                          <select
                            value={timeline}
                            onChange={(e) => setTimeline(e.target.value)}
                            className="w-full border border-[#D8C8B5] bg-[#F7F5F0]/40 px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70] focus:bg-white"
                          >
                            <option>Immediate / Ready Site</option>
                            <option>Within 1–3 Months</option>
                            <option>3–6 Months (Possession Soon)</option>
                            <option>Early Concept Exploration</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/80">
                          Project Vision &amp; Notes *
                        </label>
                        <textarea
                          required
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your rooms, preferred aesthetic, or any AI visualiser concept you explored..."
                          className="w-full resize-none border border-[#D8C8B5] bg-[#F7F5F0]/40 px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#B69A70] focus:bg-white"
                        />
                      </div>

                      <button
                        type="submit"
                        className="font-nav inline-flex w-full items-center justify-center gap-2.5 bg-[#222222] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#B69A70] hover:text-white cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Submit Consultation Enquiry</span>
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="py-12 text-center">
                    <CheckCircle2 className="mx-auto h-14 w-14 text-[#B69A70]" />
                    <h3 className="font-serif mt-5 text-3xl font-medium text-[#222222]">
                      Thank You, {name}.
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm font-light leading-relaxed text-[#222222]/75">
                      Your demonstration enquiry for{' '}
                      <span className="font-medium text-[#222222]">{projectType}</span> has been
                      recorded. Once connected to SIRA Interiors&apos; live email/CRM workflow, our
                      studio team will respond within one working day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setPropertySize('');
                        setMessage('');
                      }}
                      className="font-nav mt-8 border border-[#222222] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#222222] transition-colors hover:bg-[#222222] hover:text-white cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
